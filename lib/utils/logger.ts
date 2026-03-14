export function logInfo(message: string, meta?: Record<string, unknown>) {
  console.info(`[OT Guardian] ${message}`, meta ?? {});
}

export function logError(message: string, error?: unknown) {
  console.error(`[OT Guardian] ${message}`, error);
}
