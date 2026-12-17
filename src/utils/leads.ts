interface LeadSubmissionPayload {
  contactName: string;
  email: string;
  phone: string;
  productModel: string;
  monthlyInstallment: string;
  notes: string;
}

interface LeadSubmissionResult {
  ok: boolean;
  isPreview: boolean;
  leadId: number;
  error?: string;
}

const LEAD_TIMEOUT_MS = 15_000;

export async function submitOdooLead(
  payload: LeadSubmissionPayload,
  fallbackLeadId = 2048
): Promise<LeadSubmissionResult> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), LEAD_TIMEOUT_MS);

  try {
    const response = await fetch('/api/odoo/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const raw = await response.text();
    let data: {
      ok?: boolean;
      mode?: 'live' | 'preview';
      leadId?: number;
      error?: string;
    } = {};

    if (raw) {
      try {
        data = JSON.parse(raw) as typeof data;
      } catch {
        data = {};
      }
    }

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
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        isPreview: true,
        leadId: fallbackLeadId,
        error: 'Request timed out. Please try again.',
      };
    }
    return {
      ok: false,
      isPreview: true,
      leadId: fallbackLeadId,
      error: 'Unable to submit request. Please try again.',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
