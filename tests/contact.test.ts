import test from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "../lib/contact-schema.ts";
import { sendEnquiry } from "../lib/send-enquiry.ts";
const enquiry = {
  name: "Test Customer",
  phone: "+91 90000 00000",
  email: "",
  type: "Eyeglasses" as const,
  message: "Please share information about frames.",
  consent: true as const,
  website: "",
};
const config = {
  apiKey: "test-placeholder",
  from: "test@example.com",
  to: "store@example.com",
};
test("form accepts an optional blank email and a normal phone", () => {
  assert.equal(contactSchema.safeParse(enquiry).success, true);
});
test("invalid phone, missing consent, short message and bot honeypot fail", () => {
  for (const update of [
    { phone: "not a number" },
    { phone: "123" },
    { consent: false },
    { message: "Hi" },
    { website: "spam.example" },
    { email: "bad-email" },
  ])
    assert.equal(
      contactSchema.safeParse({ ...enquiry, ...update }).success,
      false,
    );
});
test("delivery fails when the provider rejects a message", async () => {
  assert.equal(
    await sendEnquiry(
      enquiry,
      config,
      async () => new Response('{"error":"rejected"}', { status: 422 }),
    ),
    false,
  );
});
test("an HTTP success without a delivery ID is not treated as sent", async () => {
  assert.equal(
    await sendEnquiry(enquiry, config, async () => Response.json({})),
    false,
  );
});
test("valid provider acknowledgement succeeds and uses a fixed recipient", async () => {
  let payload: any;
  const success = await sendEnquiry(
    { ...enquiry, email: "customer@example.com" },
    config,
    async (_url, init) => {
      payload = JSON.parse(init?.body as string);
      return Response.json({ id: "test-delivery-id" });
    },
  );
  assert.equal(success, true);
  assert.deepEqual(payload.to, ["store@example.com"]);
  assert.equal(payload.reply_to, "customer@example.com");
  assert.ok(payload.text.includes(enquiry.phone));
  assert.equal(payload.html, undefined);
});
test("provider network failures do not return a successful result", async () => {
  await assert.rejects(() =>
    sendEnquiry(enquiry, config, async () => {
      throw new Error("network unavailable");
    }),
  );
});
