import type { StaticImageData } from "next/image";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type HeroAction = { label: string; href: string; newTab?: boolean };

interface EditorialHeroProps {
  id?: string;
  title: string;
  eyebrow?: string;
  description?: string;
  image: string | StaticImageData;
  imageAlt?: string;
  imagePosition?: string;
  primary?: HeroAction;
  secondary?: HeroAction;
  compact?: boolean;
}

export function EditorialHero({ id, title, eyebrow, description, image, imageAlt = "", imagePosition, primary, secondary, compact }: EditorialHeroProps) {
  return (
    <section
      id={id}
      data-navbar-theme="dark"
      className={cn("editorial-hero", compact && "editorial-hero-compact")}
    >
      <Image src={image} alt={imageAlt} fill preload fetchPriority="high" sizes="100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
      <div aria-hidden="true" className="editorial-hero-scrim" />
      <div className="editorial-hero-content">
        {eyebrow && <p className="editorial-hero-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="editorial-hero-description">{description}</p>}
        {(primary || secondary) && (
          <div className="editorial-hero-actions">
            {primary && (
              <Link href={primary.href} prefetch={false} target={primary.newTab ? "_blank" : undefined} rel={primary.newTab ? "noopener noreferrer" : undefined} className="editorial-hero-link editorial-hero-primary">
                {primary.label}
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
            )}
            {secondary && (
              <Link href={secondary.href} prefetch={false} className="editorial-hero-link editorial-hero-secondary">
                {secondary.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
