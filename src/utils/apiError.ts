// API failures arrive as { data: { error } }. Fall back when the request never got an answer.
export function apiError(error: unknown, fallback: string) {
  const message = (error as { data?: { error?: unknown } } | undefined)?.data?.error;
  return typeof message === "string" ? message : fallback;
}
