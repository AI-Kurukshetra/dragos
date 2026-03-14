import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { generateComplianceReport } from '@/services/compliance-engine';
import { requireRole } from '@/lib/security/requireRole';
import { logAuditEvent } from '@/lib/security/audit';

const reportSchema = z.object({
  framework: z.enum(['NERC CIP', 'IEC 62443', 'NIST CSF'])
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('compliance_reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Compliance Officer');
  if (authError) return authError;
  const parsed = await parseBody(request, reportSchema);
  if ('error' in parsed) return parsed.error;

  const report = await generateComplianceReport(parsed.data.framework);
  await logAuditEvent({
    action: 'compliance_report_generated',
    entity: 'compliance_reports',
    entity_id: report.id
  });
  return ok(report);
}
