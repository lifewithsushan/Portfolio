import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blog } from "@/components/sections/Blog";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/ui/Footer";
import { Chatbot } from "@/components/chatbot/Chatbot";
import { CursorFollower } from "@/components/ui/CursorFollower";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { BackToTop } from "@/components/ui/BackToTop";
import { ShareButton } from "@/components/ui/ShareButton";
import { GitHubStats } from "@/components/ui/GitHubStats";
import { useForm } from "@/hooks/useForm";

const LazyThreeBackground = lazy(() =>
  import("@/components/ui/ThreeBackground").then((m) => ({
    default: m.ThreeBackground,
  }))
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mount3D, setMount3D] = useState(false);
  const {
    formData,
    formStatus,
    autoReplySent,
    submittedEmail,
    handleSubmit,
    updateField,
    prefillInquiry,
  } = useForm();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setTimeout(() => setMount3D(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>

      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobile={() => setMobileMenuOpen((o) => !o)}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <main id="main-content">
        <Hero />
        <div className="relative">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "url(/sushan-kc-khatri.jpg)", backgroundAttachment: "fixed" }}
          />
          <SectionDivider />
        </div>
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects
          onDiscussProject={(title) =>
            prefillInquiry(`Hi Sushan, I'd like to discuss a project similar to "${title}".`)
          }
        />
        <SectionDivider />
        <Services
          onSelectService={(title) =>
            prefillInquiry(`Hi Sushan, I'm interested in your ${title} service.`)
          }
        />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Certifications />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <Blog />
        <GitHubStats />
        <SectionDivider />
        <FAQ />
        <SectionDivider />
        <Contact
          formData={formData}
          formStatus={formStatus}
          autoReplySent={autoReplySent}
          submittedEmail={submittedEmail}
          onSubmit={handleSubmit}
          onFieldChange={updateField}
        />
      </main>

      {mount3D && (
        <Suspense fallback={null}>
          <LazyThreeBackground />
        </Suspense>
      )}
      <ScrollProgress />
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center gap-2.5">
        <BackToTop />
        <ShareButton />
      </div>
      <Footer />
      <Chatbot />
      <CursorFollower />
    </div>
  );
}
