export interface LeadSubmissionPayload {
  contactName: string;
  email: string;
  phone: string;
  productModel: string;
  monthlyInstallment: string;
  notes: string;
}

export interface LeadSubmissionResult {
  ok: boolean;
  isPreview: boolean;
  leadId: number;
  error?: string;
}

export async function submitOdooLead(
  payload: LeadSubmissionPayload,
  fallbackLeadId = 2048
): Promise<LeadSubmissionResult> {
  const response = await fetch('/api/odoo/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as {
    ok?: boolean;
    mode?: 'live' | 'preview';
    leadId?: number;
    error?: string;
  };

  if (!response.ok || !data.ok) {
    return {
      ok: false,
      isPreview: true,
      leadId: fallbackLeadId,
      error: data.error ?? 'Unable to submit request. Please try again.',
    };
  }

  return {
    ok: true,
    isPreview: data.mode !== 'live',
    leadId: data.leadId ?? fallbackLeadId,
  };
}
