import { EditorialHero } from "@/components/sections/editorial-hero";

export function CommercialHero() {
  return (
    <EditorialHero
      id="commercial-hero"
      title={"The Responsive Workspace."}
      description={"We engineer adaptive commercial environments where infrastructure responds to human rhythms and environmental signals, adjusting light, sound, and micro climates to unlock focus, rest, and cross organizational connection."}
      image="/images/projects/commercial/meta-office-gurgaon/1.jpg"
      imageAlt={"Modern Intelligent Commercial Space"}
      imagePosition="56% center"
      primary={{ label: "Schedule an Institutional Consultation", href: "/contact" }}
      secondary={{ label: "Explore Commercial Portfolios", href: "/projects" }}
    />
  );
}
