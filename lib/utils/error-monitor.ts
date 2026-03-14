import { logError } from './logger';
import { incrementMetric } from './metrics';

export function captureError(message: string, error?: unknown) {
  logError(message, error);
  incrementMetric('errors_captured');
}
