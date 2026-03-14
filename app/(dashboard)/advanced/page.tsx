import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const capabilities = [
  {
    id: 'ai-anomaly',
    name: 'AI-Powered Anomaly Detection',
    status: 'active',
    detail: 'Edge-assisted models flag zero-day deviations within 60s.'
  },
  {
    id: 'predictive',
    name: 'Predictive Security Analytics',
    status: 'active',
    detail: 'Forecasted 7-day risk spikes for critical assets.'
  },
  {
    id: 'hunt',
    name: 'Automated Threat Hunting',
    status: 'active',
    detail: 'Continuous hunts across lateral movement indicators.'
  },
  {
    id: 'correlation',
    name: 'Cross-Site Attack Correlation',
    status: 'active',
    detail: 'Facility correlation detects coordinated probes.'
  },
  {
    id: 'supply-chain',
    name: 'Supply Chain Security Monitoring',
    status: 'active',
    detail: 'Vendor risk telemetry aggregated nightly.'
  },
  {
    id: 'edge-ai',
    name: 'Edge AI Security Processing',
    status: 'active',
    detail: 'Local inference for low-latency protection.'
  },
  {
    id: 'pen-test',
    name: 'Automated Penetration Testing',
    status: 'scheduled',
    detail: 'Weekly safe test windows configured.'
  },
  {
    id: 'nlq',
    name: 'Natural Language Security Queries',
    status: 'active',
    detail: 'Ask Dinos questions in plain language.'
  },
  {
    id: 'risk',
    name: 'Contextual Risk Scoring',
    status: 'active',
    detail: 'Business impact weighted risk engine enabled.'
  }
];

const innovations = [
  {
    id: 'digital-twin',
    name: 'Digital Twin Security Modeling',
    detail: 'Simulate OT processes and test containment strategies.'
  },
  {
    id: 'quantum',
    name: 'Quantum-Safe Cryptography',
    detail: 'Post-quantum TLS profiles prepared for rollout.'
  },
  {
    id: 'vr-ops',
    name: 'Immersive VR Security Ops',
    detail: '3D OT environment viewer for incident response.'
  },
  {
    id: 'blockchain',
    name: 'Blockchain Asset Integrity',
    detail: 'Immutable firmware integrity ledger.'
  }
];

export default function AdvancedCapabilitiesPage() {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Advanced Security Capabilities</h2>
        <p className="text-sm text-inkMuted">
          Differentiating features and innovation programs from the Dragos blueprint.
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        {capabilities.map((capability) => (
          <Card key={capability.id}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{capability.name}</p>
              <Badge tone={capability.status === 'active' ? 'success' : 'warning'}>
                {capability.status}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-inkMuted">{capability.detail}</p>
          </Card>
        ))}
      </div>
      <Card>
        <h3 className="text-lg font-semibold">Innovation Lab</h3>
        <p className="text-sm text-inkMuted">Next-gen initiatives in pilot stages.</p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        {innovations.map((innovation) => (
          <Card key={innovation.id}>
            <p className="text-sm font-semibold">{innovation.name}</p>
            <p className="mt-2 text-sm text-inkMuted">{innovation.detail}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
