export function calculateRiskScore(inputs: {
  vulnerabilityCount: number;
  threatCount: number;
  assetCriticality: number;
}) {
  const base = inputs.assetCriticality * 10;
  const vulnWeight = inputs.vulnerabilityCount * 6;
  const threatWeight = inputs.threatCount * 8;
  return Math.min(100, base + vulnWeight + threatWeight);
}

export function criticalityFromType(type: string) {
  const normalized = type.toLowerCase();
  if (normalized.includes('scada')) return 9;
  if (normalized.includes('plc')) return 8;
  if (normalized.includes('hmi')) return 7;
  return 5;
}
