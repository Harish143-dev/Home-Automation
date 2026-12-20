import { EditorialHero } from "@/components/sections/editorial-hero";

export function AirportLoungesHero() {
  return (
    <EditorialHero
      title={"Intelligent Automation Solutions for Airport Lounges"}
      description={"Create premium airport lounge experiences with intelligent control of lighting, climate, audio, visual systems, networking, and security—all managed seamlessly for greater passenger comfort and operational efficiency."}
      image={"/images/projects/commercial/ey-gurgaon/1.jpg"}
      imageAlt={"Premium Airport Lounge Automation"}
      primary={{ label: "Talk to an Airport Automation Expert", href: "/contact" }}
      secondary={{ label: "Explore Our Solutions", href: "/contact" }}
    />
  );
}
