import { EditorialHero } from "@/components/sections/editorial-hero";

export function OfficeHero() {
  return (
    <EditorialHero
      title={"Smart Office Automation Solutions for Modern Workspaces"}
      description={"Create a connected and efficient workplace with integrated solutions for lighting control, motorized shades, audio-video, conferencing, networking, security, and workspace management. Designed for offices of every scale, our automation solutions simplify control, support energy efficiency, and improve everyday workplace operations."}
      image="/images/projects/commercial/ey-gurgaon/1.jpg"
      imageAlt={"Smart Office Automation Solutions"}
      primary={{ label: "Request a Consultation", href: "/contact" }}
      secondary={{ label: "Visit Our Experience Center", href: "/experience-center" }}
    />
  );
}
