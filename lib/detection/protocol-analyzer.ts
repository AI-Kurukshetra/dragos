const protocolRules: Record<string, string[]> = {
  Modbus: ['read_coils', 'write_multiple'],
  'OPC-UA': ['browse', 'write', 'session'],
  DNP3: ['read', 'operate', 'direct_operate']
};

export function analyzeProtocolEvent(protocol: string, event: string) {
  const allowed = protocolRules[protocol] ?? [];
  const isKnown = allowed.some((rule) => event.includes(rule));
  return {
    protocol,
    event,
    isKnown,
    riskFlag: !isKnown
  };
}
