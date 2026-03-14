import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { listIntegrations } from '@/services/integrations';

export default function IntegrationsPage() {
  const integrations = listIntegrations();

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Integration APIs</h2>
        <p className="text-sm text-inkMuted">
          Connect SIEM, SOAR, and OT-specific threat intelligence platforms.
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card key={integration.id}>
            <p className="text-sm text-inkMuted">{integration.name}</p>
            <div className="mt-3">
              <Badge tone={integration.status === 'connected' ? 'success' : 'neutral'}>
                {integration.status}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
