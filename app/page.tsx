import { siteConfig } from "@/config/site";
import { Hero } from "@/components/sections/Hero";
import { HomeSections } from "@/components/sections/HomeSections";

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
      <HomeSections />
    </>
  );
}
