import "server-only";

import { createHash } from "node:crypto";

type MetaEventName =
    | "Lead"
    | "CompleteRegistration"
    | "StartTrial"
    | "Subscribe"
    | "Purchase";

type CustomDataValue =
    | string
    | number
    | boolean
    | string[]
    | undefined;

interface SendMetaEventInput {
    eventName: MetaEventName;
    eventId: string;
    eventSourceUrl: string;

    email?: string;
    phone?: string;
    externalId?: string;

    clientIpAddress?: string;
    clientUserAgent?: string;

    fbp?: string;
    fbc?: string;

    customData?: Record<string, CustomDataValue>;
    eventTime?: number;
}

interface MetaApiResponse {
    events_received?: number;
    messages?: string[];
    fbtrace_id?: string;
    error?: {
        message?: string;
        type?: string;
        code?: number;
    };
}

function sha256(value: string): string {
    return createHash("sha256").update(value).digest("hex");
}

function normalizeEmail(value: string): string {
    return value.trim().toLowerCase();
}

function normalizePhone(value: string): string {
    return value.replace(/\D/g, "");
}

function removeUndefined<T extends Record<string, unknown>>(
    value: T,
): Partial<T> {
    return Object.fromEntries(
        Object.entries(value).filter(([, item]) => item !== undefined),
    ) as Partial<T>;
}

function sanitizeEventSourceUrl(value: string): string {
    const fallbackUrl =
        process.env.NEXT_PUBLIC_APP_URL ?? "https://unda.pro";

    try {
        const url = new URL(value);
        const allowedHosts = new Set([
            "unda.pro",
            "www.unda.pro",
            "app.unda.pro",
        ]);

        if (!allowedHosts.has(url.hostname)) {
            return fallbackUrl;
        }

        // Meta-ს არ ვუგზავნით query parameters-ს ან hash-ს.
        return `${url.origin}${url.pathname}`;
    } catch {
        return fallbackUrl;
    }
}

export async function sendMetaEvent(
    input: SendMetaEventInput,
): Promise<MetaApiResponse> {
    const pixelId = process.env.META_PIXEL_ID;
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
    const apiVersion =
        process.env.META_GRAPH_API_VERSION ?? "v25.0";

    if (!pixelId) {
        throw new Error("META_PIXEL_ID is missing.");
    }

    if (!accessToken) {
        throw new Error("META_CAPI_ACCESS_TOKEN is missing.");
    }

    const userData = removeUndefined({
        em: input.email
            ? [sha256(normalizeEmail(input.email))]
            : undefined,

        ph: input.phone
            ? [sha256(normalizePhone(input.phone))]
            : undefined,

        external_id: input.externalId
            ? [sha256(input.externalId)]
            : undefined,

        client_ip_address: input.clientIpAddress,
        client_user_agent: input.clientUserAgent,

        // _fbp და _fbc არ უნდა დაიჰეშოს.
        fbp: input.fbp,
        fbc: input.fbc,
    });

    const customData = input.customData
        ? removeUndefined(input.customData)
        : undefined;

    const payload = {
        data: [
            {
                event_name: input.eventName,
                event_time:
                    input.eventTime ?? Math.floor(Date.now() / 1000),

                event_id: input.eventId,
                action_source: "website",

                event_source_url: sanitizeEventSourceUrl(
                    input.eventSourceUrl,
                ),

                user_data: userData,

                ...(customData &&
                    Object.keys(customData).length > 0 && {
                    custom_data: customData,
                }),
            },
        ],

        ...(process.env.META_TEST_EVENT_CODE && {
            test_event_code: process.env.META_TEST_EVENT_CODE,
        }),
    };

    const endpoint =
        `https://graph.facebook.com/${apiVersion}` +
        `/${pixelId}/events` +
        `?access_token=${encodeURIComponent(accessToken)}`;

    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
    });

    const result =
        (await response.json().catch(() => null)) as
        | MetaApiResponse
        | null;

    if (!response.ok || result?.events_received !== 1) {
        throw new Error(
            result?.error?.message ??
            `Meta CAPI request failed with ${response.status}.`,
        );
    }

    return result;
}