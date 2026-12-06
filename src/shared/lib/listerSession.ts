export const LISTER_AUTH_STORAGE_KEY = "rewaciti-lister-auth";

export const hasListerSession = () => {
  if (typeof window === "undefined") return false;

  try {
    const raw = window.localStorage.getItem(LISTER_AUTH_STORAGE_KEY);
    if (!raw) return false;

    const parsed = JSON.parse(raw) as { state?: { token?: string | null } };
    return Boolean(parsed.state?.token);
  } catch {
    return false;
  }
};
