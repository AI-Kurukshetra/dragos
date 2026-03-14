import { formatRiskScore } from '@/lib/utils/format';

describe('formatRiskScore', () => {
  it('returns Critical for high scores', () => {
    expect(formatRiskScore(90)).toBe('Critical');
  });

  it('returns Low for low scores', () => {
    expect(formatRiskScore(10)).toBe('Low');
  });
});
