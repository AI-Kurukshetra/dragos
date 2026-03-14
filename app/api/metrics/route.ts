import { ok } from '@/lib/api/response';
import { getMetricsSnapshot } from '@/lib/utils/metrics';

export async function GET() {
  return ok(getMetricsSnapshot());
}
