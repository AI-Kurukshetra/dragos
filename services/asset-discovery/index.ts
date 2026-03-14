import { createSupabaseServerClient } from '@/lib/supabase/server';
import { calculateRiskScore, criticalityFromType } from '@/lib/security/risk';

type AssetInput = {
  name: string;
  type: string;
  facility_id?: string | null;
  protocol_id?: string | null;
  ip_address?: string | null;
  mac_address?: string | null;
};

export function generateFingerprint(input: AssetInput) {
  return Buffer.from(
    `${input.name}|${input.type}|${input.ip_address ?? ''}|${input.mac_address ?? ''}`
  ).toString('base64');
}

export async function registerAsset(input: AssetInput) {
  const supabase = await createSupabaseServerClient();
  const fingerprint = generateFingerprint(input);
  const riskScore = calculateRiskScore({
    vulnerabilityCount: 0,
    threatCount: 0,
    assetCriticality: criticalityFromType(input.type)
  });

  const { data, error } = await supabase
    .from('assets')
    .insert({
      ...input,
      fingerprint,
      risk_score: riskScore
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}
