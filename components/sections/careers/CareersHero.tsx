import { EditorialHero } from "@/components/sections/editorial-hero";

export default function CareersHero() {
  return (
    <EditorialHero
      eyebrow={"Careers"}
      title={"Build the Future of Smart Automation with Anusha Technovision"}
      description={"Join a team that's shaping intelligent homes, hospitality, and commercial spaces through automation, innovation, and engineering excellence."}
      image="/images/projects/restaurant/unico/1.jpg"
      imageAlt={"Careers at Anusha Technovision"}
      primary={{ label: "View Open Positions", href: "#open-positions" }}
    />
  );
}
