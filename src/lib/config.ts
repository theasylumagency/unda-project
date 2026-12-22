export type FinanceOperatorStatus = "development" | "available";

export const financeOperatorStatus: FinanceOperatorStatus =
  process.env.NEXT_PUBLIC_FINANCE_OPERATOR_STATUS === "available"
    ? "available"
    : "development";

export const financeOperatorUrl =
  process.env.NEXT_PUBLIC_FINANCE_OPERATOR_URL ?? "https://finance.unda.pro/";

export const socialOperatorUrl =
  process.env.NEXT_PUBLIC_SOCIAL_OPERATOR_URL ?? "https://social.unda.pro/";

export const loginUrl = process.env.NEXT_PUBLIC_LOGIN_URL ?? "https://app.unda.pro/";

export const asylumAgencyUrl =
  process.env.NEXT_PUBLIC_ASYLUM_AGENCY_URL ?? "https://theasylum.agency/";

export const contactEmailUrl =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL_URL ?? "mailto:hello@unda.pro";

export const linkedinUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com/company/unda-ai/";
