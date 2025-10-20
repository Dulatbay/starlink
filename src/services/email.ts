export type SubmitPayload = {
  name: string;
  phone: string;
  comment: string;
  lang?: string;
  page?: string;
};

export type SendResult = { ok: true } | { ok: false; error: string };

/**
 * Sends contact form data using Web3Forms API.
 * Requires VITE_WEB3FORMS_KEY in your environment.
 */
export async function sendContactViaWeb3Forms(payload: SubmitPayload): Promise<SendResult> {
  const accessKey = "475c1d41-c6a1-46f7-a22d-0469caf48145";
  if (!accessKey) {
    return { ok: false, error: "Missing VITE_WEB3FORMS_KEY env variable" };
  }

  const subject = `New Starlink request (${payload.lang || 'unknown'})`;
  const message = [
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Comment: ${payload.comment || '-'}`,
    payload.page ? `Page: ${payload.page}` : undefined,
  ].filter(Boolean).join("\n");

  const formData = new FormData();
  formData.append("access_key", accessKey);
  formData.append("subject", subject);
  formData.append("from_name", payload.name);
  // Note: Web3Forms doesn't require email; include a placeholder to improve deliverability.
  formData.append("from_email", "no-reply@starlink.kz");
  formData.append("message", message);
  // Honeypot for spam bots
  formData.append("botcheck", "");

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.success === false) {
      const msg = data?.message || `HTTP ${res.status}`;
      return { ok: false, error: msg };
    }
    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: e?.message || "Network error" };
  }
}

