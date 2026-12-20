import { EditorialHero } from "@/components/sections/editorial-hero";

export function GuestRoomHero() {
  return (
    <EditorialHero
      title={"Smart Guest Room Automation & Guest Room Management Systems (GRMS)"}
      description={"Deliver exceptional guest experiences while optimizing energy efficiency and hotel operations with intelligent guest room automation solutions designed for modern hospitality."}
      image={"/images/projects/hospitality/le-meridien/1.jpg"}
      imageAlt={"Smart Guest Room Automation"}
      primary={{ label: "Schedule a Hospitality Consultation", href: "/contact" }}
      secondary={{ label: "Book a Live Demo", href: "/experience-center" }}
    />
  );
}
