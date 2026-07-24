import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import ViewTracker from "@/components/ViewTracker";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Haram Shahzad Cheema",
  jobTitle: "Computer Science Student & Software Engineer",
  url: "https://haramshahzadcheema.com",
  email: "mailto:haramgotnochill@gmail.com",
  sameAs: [
    "https://github.com/haramshahzadcheema",
    "https://www.linkedin.com/in/haram-shahzad-070a2b35b/",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "NUST",
  },
};

export default function Home() {
  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        background: "oklch(0.99 0 0)",
        color: "oklch(0.15 0 0)",
        overflowX: "hidden",
      }}
    >
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ViewTracker />
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Work />
      <Skills />
      <Faq />
      <Contact />
    </div>
  );
}
