import { EditorialHero } from "@/components/sections/editorial-hero";
import heroImage from "@/assets/projects/private-residence.webp";

export default function BlogHero() {
  return (
    <EditorialHero
      eyebrow={"Blog Collection"}
      title={"Blog"}
      description={"(Blogs by ATPL)"}
      image={heroImage}
      imageAlt={"Atmospheric architectural living"}
      compact
    />
  );
}
