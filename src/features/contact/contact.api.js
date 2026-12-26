const TIMEOUT_MS = 15_000;

/** Resolves only when the endpoint confirms the message with a 2xx response. */
export async function sendMessage(url, values, signal) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]),
  });
  if (!response.ok) throw new Error(`Form endpoint responded with ${response.status}`);
}

export function buildDraftUrl(address, { name, email, tel, message }) {
  const lines = [message, '', name, email, tel].filter((line, index) => index < 2 || line);
  const body = lines.join('\n').replace(/\r?\n/g, '\r\n');
  return `mailto:${address}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(body)}`;
}
