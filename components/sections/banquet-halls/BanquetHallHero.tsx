import { EditorialHero } from "@/components/sections/editorial-hero";

export function BanquetHallHero() {
  return (
    <EditorialHero
      title={"Smart Automation Solutions for Banquet Halls & Event Spaces"}
      description={"Deliver exceptional experiences for weddings, corporate events, conferences, exhibitions, and celebrations with intelligent lighting, immersive audio-visual systems, reliable networking, climate control, and centralized automation—all designed to simplify operations and enhance every event."}
      image={"/images/projects/hospitality/le-meridien/1.jpg"}
      imageAlt={"Banquet Hall Automation"}
      primary={{ label: "Book a Consultation", href: "/contact" }}
      secondary={{ label: "Explore Hospitality Projects", href: "/projects" }}
    />
  );
}
