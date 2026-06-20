/**
 * Browser-only persistence boundary. Zustand owns the active state and this
 * module keeps storage details isolated so a remote repository can replace it.
 */
export const storageKeys = {
  app: 'dineflow-store',
  version: 'dineflow-demo-v1',
} as const;

export function clearDemoData() {
  localStorage.removeItem(storageKeys.app);
  window.location.reload();
}
