export type HomeEvent =
  | "home_opening_view"
  | "home_workflow_follow"
  | "home_operator_difference_complete"
  | "home_custom_operator_click"
  | "home_social_operator_click"
  | "home_finance_operator_click"
  | "home_asylum_click"
  | "home_locale_change"
  | "home_contact_submit_success"
  | "home_contact_submit_error";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackHomeEvent(event: HomeEvent, detail?: { interest?: "custom" | "finance" }) {
  if (typeof window === "undefined") return;

  const payload = { event, ...detail };
  window.dataLayer?.push(payload);
  window.dispatchEvent(new CustomEvent("unda:analytics", { detail: payload }));
}
