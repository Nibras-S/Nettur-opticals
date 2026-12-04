import type { ContactInput } from "./contact-schema";
export type EmailConfig = { apiKey: string; from: string; to: string };
export async function sendEnquiry(
  values: ContactInput,
  config: EmailConfig,
  request: typeof fetch = fetch,
): Promise<boolean> {
  const response = await request("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      ...(values.email ? { reply_to: values.email } : {}),
      subject: `Website enquiry: ${values.type}`,
      text: `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email || "Not provided"}\nEnquiry: ${values.type}\n\n${values.message}\n\nPermission to respond: granted.`,
    }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) return false;
  const body: unknown = await response.json();
  return (
    typeof body === "object" &&
    body !== null &&
    "id" in body &&
    typeof body.id === "string" &&
    body.id.length > 0
  );
}
