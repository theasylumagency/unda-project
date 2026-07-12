import type { NextRequest } from "next/server";

export function getMetaRequestContext(
    request: NextRequest,
) {
    const forwardedFor =
        request.headers.get("x-forwarded-for");

    const clientIpAddress =
        forwardedFor?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip") ||
        undefined;

    const clientUserAgent =
        request.headers.get("user-agent") || undefined;

    const fbp =
        request.cookies.get("_fbp")?.value || undefined;

    const fbc =
        request.cookies.get("_fbc")?.value || undefined;

    return {
        clientIpAddress,
        clientUserAgent,
        fbp,
        fbc,
    };
}