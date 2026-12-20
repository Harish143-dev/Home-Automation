import { EditorialHero } from "@/components/sections/editorial-hero";
import heroImage from "@/assets/residential/hero.webp";

export function ResidentialHero() {
  return (
    <EditorialHero
      id="residential-hero"
      title={"The Intuitive Estate."}
      description={"We engineer automation architectures for India’s finest private residences, unifying lighting, climate, media and security into a single, responsive ecosystem that syncs with your design."}
      image={heroImage}
      imageAlt={"Luxury Modern Villa Residence Interior"}
      imagePosition="58% center"
      primary={{ label: "Request Architectural Consultation", href: "/contact" }}
      secondary={{ label: "Download Brochure", href: "/residential/brochure-download" }}
    />
  );
}
