import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function generateComplianceReport(framework: string) {
  const supabase = await createSupabaseServerClient();
  const { data: assets } = await supabase.from('assets').select('id');
  const { data: vulnerabilities } = await supabase.from('vulnerabilities').select('id');

  const score = Math.max(
    0,
    100 - (vulnerabilities?.length ?? 0) * 5 + (assets?.length ?? 0) * 2
  );

  const { data, error } = await supabase
    .from('compliance_reports')
    .insert({
      framework,
      score,
      summary: `Generated ${framework} report with ${assets?.length ?? 0} assets.`
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}
