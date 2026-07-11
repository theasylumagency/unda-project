export type FinanceOperatorStatus = "development" | "available";

export const financeOperatorStatus: FinanceOperatorStatus =
  process.env.NEXT_PUBLIC_FINANCE_OPERATOR_STATUS === "available"
    ? "available"
    : "development";

export const financeOperatorUrl =
  process.env.NEXT_PUBLIC_FINANCE_OPERATOR_URL ?? "https://finance.unda.ai/";

export const loginUrl = process.env.NEXT_PUBLIC_LOGIN_URL ?? "https://app.unda.ai/";
