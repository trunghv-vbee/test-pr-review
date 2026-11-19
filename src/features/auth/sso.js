export const sso = { logout: () => fetch("/api/v1/logout", { method: "POST" }) };
