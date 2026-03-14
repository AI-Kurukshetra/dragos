import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { z } from 'zod';
import { logAuditEvent } from '@/lib/security/audit';

const webhookSchema = z.object({
  source: z.string().min(2),
  event: z.string().min(2),
  payload: z.record(z.any())
});

export async function POST(request: Request) {
  const parsed = await parseBody(request, webhookSchema);
  if ('error' in parsed) return parsed.error;

  await logAuditEvent({
    action: `webhook_${parsed.data.event}`,
    entity: 'integrations',
    metadata: { source: parsed.data.source, payload: parsed.data.payload }
  });

  return ok({ received: true });
}
