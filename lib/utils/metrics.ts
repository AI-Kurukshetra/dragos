const metrics = new Map<string, number>();

export function incrementMetric(name: string, value = 1) {
  const current = metrics.get(name) ?? 0;
  metrics.set(name, current + value);
}

export function getMetricsSnapshot() {
  return Object.fromEntries(metrics.entries());
}
