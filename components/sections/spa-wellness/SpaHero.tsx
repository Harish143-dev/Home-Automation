import { EditorialHero } from "@/components/sections/editorial-hero";

export function SpaHero() {
  return (
    <EditorialHero
      title={"Intelligent Spa & Wellness Automation Solutions"}
      description={"Deliver a calming wellness experience with intelligent lighting, soothing audio, climate control, and automated shades designed to enhance guest comfort while simplifying day-to-day spa operations."}
      image={"/images/projects/hospitality/le-meridien/1.jpg"}
      imageAlt={"Intelligent Spa & Wellness Automation"}
      primary={{ label: "Schedule a Consultation", href: "/contact" }}
      secondary={{ label: "View Hospitality Projects", href: "/projects" }}
    />
  );
}
