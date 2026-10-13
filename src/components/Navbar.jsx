import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight, Phone } from "lucide-react";
import Button from "./ui/Button";
import Logo from "./Logo";
import { navLinks, site } from "../data/site";
import { useActiveSection, useScrolled } from "../hooks/useScroll";

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(20);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled ? "pt-4 px-4 sm:px-6" : "pt-0 bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "h-16 max-w-5xl rounded-full border border-white/40 bg-white/80 px-6 shadow-lift backdrop-blur-xl"
              : "h-20 max-w-container px-4 sm:px-6 lg:px-8 bg-transparent"
          }`}
        >
          <Logo className={scrolled ? "h-8 sm:h-9" : "h-9 sm:h-11 transition-all duration-500"} />

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "true" : undefined}
                    className={`link-underline text-sm font-semibold transition-colors ${
                      active === link.id ? "text-brand-700" : "text-ink-soft hover:text-brand-700"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href="#contact" size="sm" icon={ArrowRight} className="hidden sm:inline-flex">
              Get a Quote
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-dark hover:bg-brand-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-ink-dark/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              className="fixed inset-y-0 right-0 z-[70] flex w-[85%] max-w-sm flex-col bg-white shadow-lift lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            >
              <div className="flex h-16 items-center justify-between border-b border-brand-100 px-5">
                <Logo className="h-9" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-brand-100"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
                <ul className="flex flex-col gap-1">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.1 }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-[48px] items-center rounded-xl px-4 font-display text-lg font-semibold transition-colors ${
                          active === link.id ? "bg-brand-50 text-brand-700" : "text-ink-dark hover:bg-brand-50"
                        }`}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="space-y-3 border-t border-brand-100 p-5">
                <Button href="#contact" onClick={() => setOpen(false)} icon={ArrowRight} className="w-full">
                  Get a Quote
                </Button>
                <Button href={`tel:${site.contact.phoneIntl}`} variant="secondary" iconLeft={Phone} className="w-full">
                  {site.contact.phoneDisplay}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
