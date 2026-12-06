import { AppProvider } from "@/components/providers/AppProvider";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Project } from "@/components/sections/Project";
import { Certifications } from "@/components/sections/Certifications";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/data/content";
import { getSiteUrl } from "@/lib/site-url";

/** schema.org Person — helps search engines understand the page. */
function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: getSiteUrl(),
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    sameAs: [site.linkedin, site.github],
    knowsAbout: ["Linux", "Oracle Linux", "RHEL", "Ansible", "Bash", "Virtualization", "Information Security"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Page() {
  return (
    <AppProvider>
      <JsonLd />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>
      {/* paper grain — one static fixed layer */}
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[80]" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Project />
        <Certifications />
        <Education />
        <Contact />
      </main>
    </AppProvider>
  );
}
