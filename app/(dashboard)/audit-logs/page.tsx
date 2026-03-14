import { Card } from '@/components/ui/Card';
import { DataTable } from '@/components/tables/DataTable';
import { listAuditLogs } from '@/services/audit-logs';

export default async function AuditLogsPage() {
  const logs = await listAuditLogs();
  const rows = logs.map((log) => ({
    id: log.id,
    action: log.action,
    entity: log.entity,
    user: log.user?.full_name ?? 'System',
    created_at: new Date(log.created_at).toLocaleString()
  }));

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Audit Logs</h2>
        <p className="text-sm text-inkMuted">Track user actions and system events.</p>
      </Card>
      <DataTable
        columns={[
          { key: 'action', label: 'Action' },
          { key: 'entity', label: 'Entity' },
          { key: 'user', label: 'User' },
          { key: 'created_at', label: 'Time' }
        ]}
        rows={rows}
      />
    </div>
  );
}
