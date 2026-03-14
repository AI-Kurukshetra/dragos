import { ok, fail } from '@/lib/api/response';
import { getAnalyticsSnapshot } from '@/services/analytics';
import { captureError } from '@/lib/utils/error-monitor';

export async function GET() {
  try {
    const snapshot = await getAnalyticsSnapshot();
    return ok({ ...snapshot, mttdMinutes: null, mttrHours: null });
  } catch (error) {
    captureError('Analytics error', error);
    return fail(error instanceof Error ? error.message : 'Analytics error', 500);
  }
}
