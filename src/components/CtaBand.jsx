import { ArrowRight, Phone } from "lucide-react";
import Container from "./ui/Container";
import Button from "./ui/Button";
import CssBox from "./ui/CssBox";
import { site } from "../data/site";

/** Mid-page call-to-action band with floating 3D boxes. */
export default function CtaBand() {
  return (
    <section aria-label="Call to action" className="relative bg-white py-16">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-gradient px-6 py-14 text-center shadow-glow sm:px-12 lg:py-20">
          <div aria-hidden="true" className="absolute -left-10 -top-10 hidden animate-float-slow [perspective:600px] sm:block">
            <CssBox size={90} variant="white" style={{ transform: "rotateX(-20deg) rotateY(30deg)" }} className="opacity-30" />
          </div>
          <div aria-hidden="true" className="absolute -bottom-8 right-6 hidden animate-float [perspective:600px] sm:block">
            <CssBox size={110} variant="white" style={{ transform: "rotateX(-15deg) rotateY(-35deg)" }} className="opacity-25" />
          </div>
          <h2 className="mx-auto max-w-2xl text-fluid-h2 font-bold text-white">Ready to make your product stand out on the shelf?</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">Tell us about your packaging and get a tailored quote from our team.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#contact" size="lg" icon={ArrowRight}>Request a Quote</Button>
            <Button href={`tel:${site.contact.phoneIntl}`} size="lg" variant="secondary" iconLeft={Phone}>Call {site.contact.phoneDisplay}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
