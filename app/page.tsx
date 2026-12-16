import { siteConfig } from "@/config/site";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Solutions } from "@/components/sections/Solutions";
import { Gyms } from "@/components/sections/Gyms";
import { Projects } from "@/components/sections/Projects";
import { Approach } from "@/components/sections/Approach";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { FinalCta } from "@/components/sections/FinalCta";
import { Contact } from "@/components/sections/Contact";

const phoneDigits = siteConfig.contact.whatsapp.number.replace(/\D/g, "");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Luís",
    addressRegion: "MA",
    addressCountry: "BR",
  },
  areaServed: { "@type": "Country", name: "Brasil" },
  ...(phoneDigits ? { telephone: `+${phoneDigits}` } : {}),
  ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  ...(siteConfig.social.length ? { sameAs: siteConfig.social.map((s) => s.href) } : {}),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Intro />
      <Solutions />
      <Gyms />
      <Projects />
      <Approach />
      <Process />
      <About />
      <FinalCta />
      <Contact />
    </>
  );
}
