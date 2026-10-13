/**
 * Quote request submission.
 * Currently simulates a request (UI only). To go live, set
 * VITE_QUOTE_ENDPOINT in .env (e.g. a Formspree URL "https://formspree.io/f/xxxx"
 * or your own API) and it will POST multipart form data there.
 */
const ENDPOINT = import.meta.env.VITE_QUOTE_ENDPOINT;

export async function submitQuote(data) {
  if (!ENDPOINT) {
    // TODO: connect Formspree or backend API
    await new Promise((r) => setTimeout(r, 1200));
    return { ok: true, simulated: true };
  }

  const body = new FormData();
  Object.entries(data).forEach(([k, v]) => v != null && v !== "" && body.append(k, v));

  const res = await fetch(ENDPOINT, { method: "POST", body, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error("Failed to submit quote request");
  return { ok: true };
}
