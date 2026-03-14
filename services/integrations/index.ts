export function listIntegrations() {
  return [
    { id: 'siem', name: 'SIEM Connector', status: 'available' },
    { id: 'soar', name: 'SOAR Automation', status: 'available' },
    { id: 'threat-feed', name: 'Threat Intel Feed', status: 'connected' }
  ];
}
