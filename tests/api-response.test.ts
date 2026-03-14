/** @jest-environment node */
import { ok, fail } from '@/lib/api/response';

describe('api response helpers', () => {
  it('ok returns success true', async () => {
    const res = ok({ hello: 'world' });
    const body = await res.json();
    expect(body.success).toBe(true);
  });

  it('fail returns success false', async () => {
    const res = fail('nope', 400);
    const body = await res.json();
    expect(body.success).toBe(false);
  });
});
