import { EditorialHero } from "@/components/sections/editorial-hero";
import heroImage from "@/assets/projects/SawaiManMahal.webp";

export function PublicAreasHero() {
  return (
    <EditorialHero
      id="public-areas-hero"
      title={"Intelligent Public Area Automation for Hospitality Spaces"}
      description={"Deliver exceptional guest experiences with intelligent automation for hotel lobbies, receptions, corridors, lounges, and other public spaces. ATPL integrates lighting, audio, climate, displays, networking, and security into one unified system, creating welcoming, energy-efficient, and easy-to-manage hospitality environments."}
      image={heroImage}
      imageAlt={"Intelligent Public Area Automation for Hospitality Spaces"}
      primary={{ label: "Schedule a Consultation", href: "/contact" }}
      secondary={{ label: "Download Company Portfolio", href: "/residential/brochure-download" }}
    />
  );
}
