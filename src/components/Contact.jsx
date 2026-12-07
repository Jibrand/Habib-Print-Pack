import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send, Upload, MessageCircle, X } from "lucide-react";
import Section from "./ui/Section";
import Button from "./ui/Button";
import SmartImage from "./ui/SmartImage";
import SectionHeading from "./SectionHeading";
import { site } from "../data/site";
import { contacts } from "../data/contacts";
import { images } from "../data/images";
import { submitQuote } from "../services/quoteService";

const productTypes = [
  "Folding Carton",
  "Display Box",
  "Corrugated / Shipper Box",
  "Retail Box",
  "Labels & Commercial Printing",
  "Catalogue / Brochure",
  "Other",
];

const initial = { name: "", company: "", email: "", phone: "", productType: "", quantity: "", message: "", file: null };
const MAX_FILE_MB = 10;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email.";
  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!/^[+\d][\d\s-]{6,}$/.test(v.phone)) e.phone = "Please enter a valid phone number.";
  if (!v.productType) e.productType = "Please select a product type.";
  if (v.quantity && !/^\d[\d,]*$/.test(v.quantity)) e.quantity = "Quantity should be a number.";
  if (!v.message.trim()) e.message = "Please tell us about your requirement.";
  if (v.file && v.file.size > MAX_FILE_MB * 1024 * 1024) e.file = `File must be under ${MAX_FILE_MB} MB.`;
  return e;
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink-dark">
        {label} {required && <span className="text-accent" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

const inputCls = (err) =>
  `block w-full min-h-[48px] rounded-xl border bg-white/80 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition focus:outline-none focus:ring-2 ${
    err ? "border-red-400 focus:ring-red-200" : "border-brand-100 focus:border-brand-400 focus:ring-brand-200"
  }`;

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const set = (k) => (e) => {
    const v = k === "file" ? e.target.files?.[0] || null : e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast.error("Please fix the highlighted fields.");
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitQuote(values);
      setStatus("success");
      toast.success("Quote request sent!");
      setValues(initial);
    } catch {
      setStatus("idle");
      toast.error("Something went wrong. Please call or WhatsApp us.");
    }
  };

  const aria = (k) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <Section id="contact" tone="fade" label="Contact Us" blobs>
      <SectionHeading
        eyebrow="Request a Quote"
        title="Let's build your next packaging"
        intro="Share your requirement and our team will get back to you with a quote."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-5 lg:items-start 2xl:grid-rows-[auto_1fr]">
        {/* Form */}
        <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-lift sm:p-10 lg:col-span-3">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100">
                  <CheckCircle2 className="h-10 w-10 text-brand-600" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">Thank you!</h3>
                <p className="mt-2 max-w-sm text-ink-soft">Your quote request has been received. Our team will contact you shortly.</p>
                <Button variant="secondary" className="mt-8" onClick={() => setStatus("idle")}>Send another request</Button>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Full Name" required error={errors.name}>
                  <input id="name" autoComplete="name" value={values.name} onChange={set("name")} className={inputCls(errors.name)} placeholder="Your name" {...aria("name")} />
                </Field>
                <Field id="company" label="Company" error={errors.company}>
                  <input id="company" autoComplete="organization" value={values.company} onChange={set("company")} className={inputCls()} placeholder="Company name" />
                </Field>
                <Field id="email" label="Email" required error={errors.email}>
                  <input id="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={inputCls(errors.email)} placeholder="you@company.com" {...aria("email")} />
                </Field>
                <Field id="phone" label="Phone" required error={errors.phone}>
                  <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={inputCls(errors.phone)} placeholder="03XX XXXXXXX" {...aria("phone")} />
                </Field>
                <Field id="productType" label="Product Type" required error={errors.productType}>
                  <select id="productType" value={values.productType} onChange={set("productType")} className={inputCls(errors.productType)} {...aria("productType")}>
                    <option value="">Select a product</option>
                    {productTypes.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </Field>
                <Field id="quantity" label="Quantity" error={errors.quantity}>
                  <input id="quantity" inputMode="numeric" value={values.quantity} onChange={set("quantity")} className={inputCls(errors.quantity)} placeholder="e.g. 10,000" {...aria("quantity")} />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="message" label="Requirement Details" required error={errors.message}>
                    <textarea id="message" rows={4} value={values.message} onChange={set("message")} className={`${inputCls(errors.message)} resize-y`} placeholder="Box size, material, finish, printing colours, deadline…" {...aria("message")} />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="file" label="Attach Artwork / Reference (optional)" error={errors.file}>
                    {values.file ? (
                      <div className="flex min-h-[48px] items-center justify-between gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm">
                        <span className="truncate">{values.file.name}</span>
                        <button type="button" onClick={() => setValues((s) => ({ ...s, file: null }))} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-brand-100" aria-label="Remove file">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label htmlFor="file" className="flex min-h-[64px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-brand-200 bg-white/60 px-4 py-4 text-sm text-ink-soft transition hover:border-brand-400 hover:text-brand-700">
                        <Upload className="h-5 w-5" aria-hidden="true" /> Click to upload (PDF, AI, JPG, PNG · max {MAX_FILE_MB} MB)
                      </label>
                    )}
                    <input id="file" type="file" accept=".pdf,.ai,.eps,.psd,.jpg,.jpeg,.png,.zip" onChange={set("file")} className="sr-only" />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" className="w-full" disabled={status === "sending"} iconLeft={status === "sending" ? Loader2 : Send}>
                    {status === "sending" ? "Sending…" : "Request a Quote"}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Contact details */}
        <div className="space-y-5 lg:col-span-2 2xl:col-start-4 2xl:row-span-2 2xl:row-start-1">
          <div className="overflow-hidden rounded-3xl bg-brand-gradient text-white shadow-glow">
            <SmartImage image={images.contact} className="aspect-[5/2] bg-ink-dark" imgClassName="object-right" />
            <div className="p-7">
              <h3 className="text-xl font-bold text-white">Get in touch</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li><a href={`tel:${site.contact.phoneIntl}`} className="flex items-center gap-3 hover:underline"><Phone className="h-5 w-5 shrink-0" aria-hidden="true" />{site.contact.phoneDisplay}</a></li>
                <li><a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 break-all hover:underline"><Mail className="h-5 w-5 shrink-0" aria-hidden="true" />{site.contact.email}</a></li>
                <li className="flex items-center gap-3"><MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />{site.contact.address}</li>
              </ul>
              <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-700 transition hover:-translate-y-0.5">
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <ul className="space-y-3">
            {contacts.map((c) => (
              <li key={c.email} className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft">
                <p className="font-display font-bold text-ink-dark">{c.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{c.role}</p>
                <div className="mt-3 flex flex-col gap-1 text-sm text-ink-soft">
                  <a href={`tel:${c.phone}`} className="inline-flex min-h-[32px] items-center gap-2 hover:text-brand-700"><Phone className="h-4 w-4" aria-hidden="true" />{c.phoneDisplay}</a>
                  <a href={`mailto:${c.email}`} className="inline-flex min-h-[32px] items-center gap-2 break-all hover:text-brand-700"><Mail className="h-4 w-4" aria-hidden="true" />{c.email}</a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* TODO: replace with exact Google Maps embed once full address is confirmed */}
        <div className="flex overflow-hidden rounded-2xl border border-brand-100 shadow-soft lg:col-span-2 lg:col-start-4 lg:row-start-2 2xl:col-span-3 2xl:col-start-1 2xl:self-stretch">
          <iframe
            title="Map: Site Area, Karachi"
            src="https://www.google.com/maps?q=SITE+Area+Karachi&output=embed"
            className="h-56 w-full 2xl:h-auto 2xl:min-h-56"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Section>
  );
}
