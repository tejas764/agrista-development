const localPreferences = [
  ["marketmitra-alert-preferences", "agrivista-alert-preferences"],
  ["marketmitra-admin-sidebar-collapsed", "agrivista-admin-sidebar-collapsed"],
  ["market-mitra-mitra-orb-v2", "agrivista-ai-orb-v2"],
  ["market-mitra-mitra-panel-v2", "agrivista-ai-panel-v2"],
  ["market-mitra-mitra-panel-size-v1", "agrivista-ai-panel-size-v1"],
] as const;

function migrate(storage: Storage, entries: ReadonlyArray<readonly [string, string]>) {
  for (const [previous, current] of entries) {
    const value = storage.getItem(previous);
    if (value === null) continue;
    if (storage.getItem(current) === null) storage.setItem(current, value);
    storage.removeItem(previous);
  }
}

export function migrateBrandPreferences() {
  if (typeof window === "undefined") return;
  try {
    migrate(window.localStorage, localPreferences);
    migrate(window.sessionStorage, [
      ["marketmitra.auth.post-auth-redirect", "agrivista.auth.post-auth-redirect"],
    ]);
  } catch {
    // Storage can be disabled in a private browsing session.
  }
}
