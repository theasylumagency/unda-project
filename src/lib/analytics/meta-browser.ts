export type MetaBrowserEvent =
    | "Lead"
    | "CompleteRegistration"
    | "StartTrial"
    | "Subscribe"
    | "Purchase"
    | "ViewContent";

type MetaEventParameters = Record<
    string,
    string | number | boolean | string[] | undefined
>;

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void;
    }
}

export function trackMetaBrowserEvent(
    eventName: MetaBrowserEvent,
    parameters: MetaEventParameters,
    eventId: string,
): void {
    if (typeof window === "undefined") {
        return;
    }

    if (typeof window.fbq !== "function") {
        return;
    }

    window.fbq(
        "track",
        eventName,
        parameters,
        {
            eventID: eventId,
        },
    );
}