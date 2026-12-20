import { EditorialHero } from "@/components/sections/editorial-hero";

export function ExperienceHero() {
  return (
    <EditorialHero
      id="experience-hero"
      title={"See Home Automation come alive"}
      description={"Your home may be capable of more than you think. Walk through rooms where light, climate, music and security respond to the hour, then sit with our team to plan what yours could do"}
      image={"/assets/residential/hero.webp"}
      imageAlt={"Immersive Smart Home Automation Experience"}
      primary={{ label: "Schedule a Visit", href: "https://script.google.com/a/macros/anushagroup.com/s/AKfycbxva-0PxHEmyVBik8AIc7MN4Hoi6khCnWxYv6ZjJ-r1e6d1pknOy8gCgbcIs-vmtkkw/exec", newTab: true }}
      secondary={{ label: "Book a Consultation", href: "/contact" }}
    />
  );
}
