import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Container from "./ui/Container";
import Logo from "./Logo";
import { navLinks, site } from "../data/site";

export default function Footer() {
  const { contact } = site;

  return (
    <footer className="relative overflow-hidden bg-ink-dark text-white/70">
      {/* Diagonal teal accent, a brochure motif */}
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-80 w-80 rotate-45 bg-brand-gradient opacity-20 blur-2xl" />

      <Container className="relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-xl bg-white px-3 py-2">
            <Logo className="h-10" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {site.name} is a packaging manufacturer and commercial printer in Karachi, producing custom
            packaging boxes and folding cartons for brands across Pakistan. Established in {site.established}.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h3>
          <ul className="mt-5 space-y-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:text-brand-300">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={`tel:${contact.phoneIntl}`} className="flex items-start gap-3 hover:text-brand-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-start gap-3 break-all hover:text-brand-300">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
              {contact.address}
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">Certifications</h3>
          <ul className="mt-5 space-y-3">
            {site.certifications.map((c) => (
              <li key={c.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">{c.label}</p>
                  <p className="text-xs">Certified by {site.certifiedBy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-center text-xs sm:flex-row sm:text-left">
          <p>© 2026 {site.name} All rights reserved.</p>
          <p>Part of the {site.group}</p>
        </Container>
      </div>
    </footer>
  );
}
