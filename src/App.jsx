import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import FloatingButtons from "./components/FloatingButtons";

// Below-the-fold sections are code-split to keep the initial bundle small
const About = lazy(() => import("./components/About"));
const Services = lazy(() => import("./components/Services"));
const Products = lazy(() => import("./components/Products"));
const Machinery = lazy(() => import("./components/Machinery"));
const Process = lazy(() => import("./components/Process"));
const QA = lazy(() => import("./components/QA"));
const Sustainability = lazy(() => import("./components/Sustainability"));
const WhyUs = lazy(() => import("./components/WhyUs"));
const CtaBand = lazy(() => import("./components/CtaBand"));
const Team = lazy(() => import("./components/Team"));
const Clients = lazy(() => import("./components/Clients"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const DownloadBrochure = lazy(() => import("./components/DownloadBrochure"));
const FAQ = lazy(() => import("./components/FAQ"));
const Contact = lazy(() => import("./components/Contact"));

const Fallback = () => <div className="min-h-screen bg-brand-50" aria-hidden="true" />;

export default function App() {
  return (
    // reducedMotion="user" makes every Framer Motion animation respect the OS setting
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Hero />
        <Stats />
        <Suspense fallback={<Fallback />}>
          <About />
          <Services />
          <Products />
          <Machinery />
          <Process />
          <QA />
          <Sustainability />
          <WhyUs />
          <CtaBand />
          <Team />
          <Clients />
          <Testimonials />
          <DownloadBrochure />
          <FAQ />
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <FloatingButtons />

      <Toaster
        position="top-center"
        toastOptions={{
          className: "!rounded-xl !font-sans !text-sm !shadow-lift",
          success: { iconTheme: { primary: "#17B1B1", secondary: "#fff" } },
        }}
      />
    </MotionConfig>
  );
}
