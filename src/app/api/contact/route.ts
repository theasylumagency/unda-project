import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  workflow?: unknown;
  tools?: unknown;
  website?: unknown;
  consent?: unknown;
  interest?: unknown;
  locale?: unknown;
  durationMs?: unknown;
};

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function getClientId(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

function isRateLimited(clientId: string) {
  const now = Date.now();
  const current = rateLimit.get(clientId);
  if (!current || current.resetAt < now) {
    rateLimit.set(clientId, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 5;
}

export async function POST(request: Request) {
  if (isRateLimited(getClientId(request))) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  let raw: ContactPayload;
  try {
    raw = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, code: "validation_error" }, { status: 400 });
  }

  if (text(raw.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const payload = {
    name: text(raw.name, 120),
    email: text(raw.email, 180),
    company: text(raw.company, 160),
    workflow: text(raw.workflow, 3000),
    tools: text(raw.tools, 500),
    interest: raw.interest === "finance" ? "finance" : "custom",
    locale: raw.locale === "ka" ? "ka" : "en",
  };

  const invalid =
    payload.name.length < 2 ||
    !emailPattern.test(payload.email) ||
    payload.company.length < 2 ||
    payload.workflow.length < 20 ||
    raw.consent !== true ||
    typeof raw.durationMs !== "number" ||
    raw.durationMs < 1000;

  if (invalid) {
    return NextResponse.json({ ok: false, code: "validation_error" }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ ok: false, code: "destination_not_configured" }, { status: 503 });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONTACT_WEBHOOK_BEARER_TOKEN
          ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_BEARER_TOKEN}` }
          : {}),
      },
      body: JSON.stringify({ ...payload, source: "unda.pro homepage", submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) throw new Error("Contact destination rejected the request");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, code: "delivery_error" }, { status: 502 });
  }
}
