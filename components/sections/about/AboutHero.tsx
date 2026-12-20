import { EditorialHero } from "@/components/sections/editorial-hero";
import heroImage from "@/assets/projects/private-residence.webp";

export default function AboutHero() {
  return (
    <EditorialHero
      title={"Engineering Intelligent\nSpaces Since 2002"}
      description={"Transforming homes, hotels, and commercial spaces with intelligent automation, innovative technology, and seamless user experiences for over 20 years."}
      image={heroImage}
      imageAlt={"Architectural Smart Home"}
      primary={{ label: "Explore Our Solutions", href: "/projects" }}
      secondary={{ label: "Talk to Our Experts", href: "/contact" }}
    />
  );
}
