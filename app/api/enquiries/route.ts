const ENDPOINT = "https://uljlkctbyglaixbhdfft.supabase.co/functions/v1/platform-enquiries/infotech";
const MAX_BYTES = 32 * 1024;
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return fail("Request not allowed.", 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return fail("Expected JSON.", 415);
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return fail("Your enquiry is too long.", 413);

  let input: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BYTES) { await reader.cancel(); return fail("Your enquiry is too long.", 413); }
        chunks.push(value);
      }
    }
    input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error();
  } catch { return fail("Invalid enquiry. Please check your details.", 400); }

  const limits: Record<string, number> = { name: 200, email: 254, phone: 50, subject: 300, message: 10000, inquiry_type: 100, country: 100, external_enquiry_id: 100 };
  const payload: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = input[key];
    if (value === undefined) continue;
    if (typeof value !== "string" || value.trim().length > max) return fail("Please check your enquiry details and field lengths.", 422);
    if (value.trim()) payload[key] = value.trim();
  }
  if (!payload.name || !payload.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return fail("Please enter your name and a valid email address.", 422);
  if (input.consent !== true) return fail("Please acknowledge the consent notice before submitting.", 422);

  const apiKey = process.env.PLATFORM_ENQUIRIES_API_KEY;
  if (!apiKey) return fail("Enquiries are temporarily unavailable. Please email reachus@ccentrik.com.", 503);

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Platform-Api-Key": apiKey },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || result?.success !== true) {
      return fail(response.status === 429 ? "Too many attempts. Please wait a few minutes before trying again." : "Your enquiry wasn't accepted. Please check your details or email reachus@ccentrik.com.", response.status === 429 ? 429 : 502);
    }
    return Response.json({ success: true });
  } catch {
    // A timeout can happen after CRM acceptance; do not automatically retry.
    return fail("We couldn't confirm your enquiry. Please contact reachus@ccentrik.com before submitting again.", 503);
  }
}
