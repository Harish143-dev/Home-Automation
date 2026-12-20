import { EditorialHero } from "@/components/sections/editorial-hero";

export function HospitalityHero() {
  return (
    <EditorialHero
      id="hospitality-hero"
      title={"Intelligent Automation for\nModern Hospitality Experiences"}
      description={"Enhance guest comfort, streamline operations, and deliver seamless hospitality experiences through smart automation solutions."}
      image="/images/projects/hospitality/the-grand/1.jpg"
      imageAlt={"Luxury Hospitality Automation Interior"}
      primary={{ label: "Schedule a Consultation", href: "/contact" }}
      secondary={{ label: "Explore Hospitality Projects", href: "/projects#hospitality" }}
    />
  );
}
