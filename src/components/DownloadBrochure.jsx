import { motion } from "framer-motion";
import { Download, FileText, CheckCircle2 } from "lucide-react";
import Container from "./ui/Container";
import Button from "./ui/Button";

export default function DownloadBrochure() {
  return (
    <section aria-label="Download brochure" className="bg-white py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="relative isolate overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-glow sm:p-12 lg:p-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
              <FileText className="h-8 w-8 text-white" />
            </div>

            <h2 className="font-display text-fluid-h2 font-bold text-white">
              Download Our Complete Company Profile
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-lg">
              Get full specifications on our machinery, production capacity, ISO 22000 & HACCP certifications, and packaging capabilities in one comprehensive PDF.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-wider text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" /> 20-Page Full Profile
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" /> Machine Specifications
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" /> SGS Certification Info
              </span>
            </div>

            <div className="mt-8 flex justify-center">
              <Button
                href="/Habib_Print_Pack_Profile.pdf"
                download="Habib_Print_Pack_Company_Profile.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                icon={Download}
              >
                Download PDF Brochure
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
