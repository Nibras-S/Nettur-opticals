"use client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  enquiryTypes,
  type ContactInput,
} from "@/lib/contact-schema";
import { whatsapp } from "@/data/site";
export default function ContactForm() {
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      type: "General Enquiry",
      message: "",
      website: "",
    },
  });
  const submit = async (values: ContactInput) => {
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.error ||
            "Your message could not be sent. Please try WhatsApp or call the store.",
        );
      setStatus({
        ok: true,
        text: "Your enquiry has been sent. Thank you for getting in touch.",
      });
      reset();
    } catch (error) {
      setStatus({
        ok: false,
        text:
          error instanceof Error
            ? error.message
            : "Unable to send. Please call or use WhatsApp.",
      });
    }
  };
  return (
    <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
      <h2>Let’s talk.</h2>
      <p>
        Tell us what you’re looking for. We’ll help you take the next step.
        Please avoid sharing medical reports or sensitive health information
        here.
      </p>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            autoComplete="name"
            maxLength={100}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <span id="name-error" className="field-error">
              {errors.name.message}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone number</label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={25}
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <span id="phone-error" className="field-error">
              {errors.phone.message}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="email">
            Email <span>(optional)</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <span id="email-error" className="field-error">
              {errors.email.message}
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="enquiry">I’m interested in</label>
          <select id="enquiry" aria-required="true" {...register("type")}>
            {enquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="field full">
          <label htmlFor="message">Your message</label>
          <textarea
            id="message"
            rows={5}
            maxLength={2000}
            placeholder="How can we help?"
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message && (
            <span id="message-error" className="field-error">
              {errors.message.message}
            </span>
          )}
        </div>
      </div>
      <label className="consent">
        <input
          type="checkbox"
          {...register("consent")}
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <span>
          I agree that Nettur Opticals may use these details to respond to my
          enquiry. Read our <Link href="/privacy-policy">privacy policy</Link>.
        </span>
      </label>
      {errors.consent && (
        <p
          id="consent-error"
          className="field-error"
          style={{ marginBottom: 15 }}
        >
          {errors.consent.message}
        </p>
      )}
      <button type="submit" className="button" disabled={isSubmitting}>
        {isSubmitting ? "Sending your enquiry…" : "Send enquiry"}
      </button>
      {status && (
        <div
          className={`form-status ${status.ok ? "success" : "error"}`}
          role="status"
          aria-live="polite"
        >
          {status.text}
          {!status.ok && (
            <p style={{ marginTop: 12 }}>
              <a
                className="underlined"
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
              >
                Continue on WhatsApp
              </a>
            </p>
          )}
        </div>
      )}
    </form>
  );
}
