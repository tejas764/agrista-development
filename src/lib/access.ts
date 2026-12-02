export const LOGIN_ENABLED = false;

const accountPaths = [
  "/admin",
  "/auth",
  "/reset-password",
  "/profile",
  "/notifications",
  "/link",
  "/diagnose",
];

export function isAccountOnlyPath(pathname: string): boolean {
  const path = pathname.toLowerCase();
  return accountPaths.some(
    (accountPath) => path === accountPath || path.startsWith(`${accountPath}/`),
  );
}
