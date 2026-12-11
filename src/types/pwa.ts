/** Chromium only, so TypeScript's DOM types do not include it. */
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>
}
