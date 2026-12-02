const DEFAULT_POST_AUTH_PATH = "/home";
const INTERNAL_REDIRECT_ORIGIN = "https://marketmitra.invalid";

export function getOAuthCallbackUrl(origin: string): string {
  return new URL("/auth", origin).toString();
}

export function getPostAuthRedirect(redirect: unknown): string {
  if (typeof redirect !== "string" || !redirect.startsWith("/")) {
    return DEFAULT_POST_AUTH_PATH;
  }

  try {
    const target = new URL(redirect, INTERNAL_REDIRECT_ORIGIN);

    if (
      target.origin !== INTERNAL_REDIRECT_ORIGIN ||
      target.pathname.replace(/\/+$/, "") === "/auth"
    ) {
      return DEFAULT_POST_AUTH_PATH;
    }

    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return DEFAULT_POST_AUTH_PATH;
  }
}
