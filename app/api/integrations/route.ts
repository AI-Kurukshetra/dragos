import { ok } from '@/lib/api/response';
import { listIntegrations } from '@/services/integrations';

export async function GET() {
  return ok(listIntegrations());
}
