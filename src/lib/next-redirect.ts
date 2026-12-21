// Server Actions signal redirect() by throwing; forms must rethrow it instead
// of reporting it as a save error.
export function isNextRedirectError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : "";
  return message.includes("NEXT_REDIRECT") || message.includes("redirect:");
}
