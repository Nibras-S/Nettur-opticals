import { createHash } from "node:crypto";
import { contactSchema } from "@/lib/contact-schema";
import { sendEnquiry } from "@/lib/send-enquiry";
export const runtime = "nodejs";
const unavailable =
  "Email enquiries are temporarily unavailable. Please contact us on WhatsApp or call the store.";
const reply = (error: string, status: number) =>
  Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return reply("Please send your enquiry through this website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply("Please use the website enquiry form.", 415);
  if (Number(request.headers.get("content-length") || 0) > 12000)
    return reply("Your message is too long.", 413);
  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply("Please include your enquiry.", 400);
    let text = "";
    let size = 0;
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 12000) {
        await reader.cancel();
        return reply("Your message is too long.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    body = JSON.parse(text);
  } catch {
    return reply("We could not read your enquiry. Please check the form.", 400);
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success)
    return reply(
      "Please check your name, phone, message and permission to respond.",
      400,
    );
  const apiKey = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM_EMAIL,
    redisUrl = process.env.UPSTASH_REDIS_REST_URL,
    redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!apiKey || !from || !redisUrl || !redisToken)
    return reply(unavailable, 503);
  const phoneKey = createHash("sha256")
    .update(parsed.data.phone.replace(/\D/g, ""))
    .digest("hex");
  try {
    // Atomic counters with expiry work across server instances; never log enquiry content.
    const script =
      "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
    const limiter = await fetch(`${redisUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["EVAL", script, "1", `nettur:contact:${phoneKey}`, "900"],
        ["EVAL", script, "1", "nettur:contact:global", "60"],
      ]),
      signal: AbortSignal.timeout(5000),
    });
    if (!limiter.ok) return reply(unavailable, 503);
    const limits = await limiter.json();
    if (
      !Array.isArray(limits) ||
      limits.length !== 2 ||
      limits.some((x) => typeof x.result !== "number" || x.error)
    )
      return reply(unavailable, 503);
    if (limits[0].result > 3 || limits[1].result > 30)
      return new Response(
        JSON.stringify({
          error: "Too many enquiries. Please wait a little or call the store.",
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Retry-After": "900",
            "Cache-Control": "no-store",
          },
        },
      );
    const sent = await sendEnquiry(parsed.data, {
      apiKey,
      from,
      to: process.env.CONTACT_TO_EMAIL || "netturopticals@gmail.com",
    });
    if (!sent)
      return reply(
        "Your message could not be sent. Please try WhatsApp or call the store.",
        502,
      );
    return Response.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply(
      "Your message could not be sent. Please try WhatsApp or call the store.",
      502,
    );
  }
}
