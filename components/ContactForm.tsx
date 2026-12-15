"use client";
import { useRef, useState } from "react";

const types = ["Request for Services", "Raise a Ticket", "Alliance/Partnership", "Careers", "Others"];
const field = "mt-2 w-full rounded-xl border border-ink/15 bg-mist/30 px-4 py-3 text-sm font-normal outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  const enquiryId = useRef("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current) return;
    const f = new FormData(e.currentTarget);
    inFlight.current = true;
    setSubmitting(true);
    setError("");
    try {
      enquiryId.current ||= crypto.randomUUID();
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"), email: f.get("email"), phone: f.get("phone"),
          country: f.get("country"), message: f.get("message"),
          inquiry_type: f.get("type"), subject: f.get("type"),
          external_enquiry_id: enquiryId.current, consent: f.get("consent") === "on",
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error(result.error || "Your enquiry could not be sent. Please try again later.");
      setSent(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "We couldn't confirm your enquiry. Please email reachus@ccentrik.com before submitting again.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }
  if (sent) return <div role="status" className="rounded-2xl bg-brand-soft p-8 text-center"><h3 className="text-2xl font-medium text-brand">Thank you for your enquiry</h3><p className="mt-3 text-sm leading-6 text-copy">Your enquiry has been received. Our team will get in touch with you.</p><button type="button" onClick={() => { enquiryId.current = ""; setSent(false); }} className="button-secondary mt-6">Send another enquiry</button></div>;
  return (
    <form onSubmit={submit} aria-busy={submitting} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium sm:col-span-2">Enquiry type *<select name="type" required defaultValue="" className={field}><option value="" disabled>How can we help?</option>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label className="text-sm font-medium">Full name *<input name="name" maxLength={200} autoComplete="name" required className={field} /></label>
      <label className="text-sm font-medium">Email *<input name="email" maxLength={254} type="email" autoComplete="email" required className={field} /></label>
      <label className="text-sm font-medium">Phone<input name="phone" maxLength={50} type="tel" autoComplete="tel" className={field} /></label>
      <label className="text-sm font-medium">Country *<input name="country" maxLength={100} autoComplete="country-name" required className={field} /></label>
      <label className="text-sm font-medium sm:col-span-2">Tell us about your project *<textarea name="message" maxLength={10000} required rows={5} placeholder="Your goals, current systems and what you need help with..." className={field} /></label>
      <label className="flex gap-2 text-xs text-copy sm:col-span-2"><input name="consent" type="checkbox" required className="mt-0.5" />By submitting this form, you acknowledge that Ccentrik may use your personal information for marketing communications.</label>
      {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><button disabled={submitting} className="button-primary disabled:cursor-wait disabled:opacity-60">{submitting ? "Sending enquiry..." : "Send enquiry"}</button></div>
    </form>
  );
}
