import { EditorialHero } from "@/components/sections/editorial-hero";
import heroImage from "@/assets/curtain-automation/hero.webp";

export function CurtainHero() {
  return (
    <EditorialHero
      id="curtain-hero"
      title={"Motorized Shades & Curtain Automation for Smart Homes"}
      description={"Enhance your home with intelligent motorized curtains and automated window shades that combine convenience, and energy efficiency. Open, close, or schedule your curtains with a keypad, smartphone, voice assistant, or preset scenes—creating the perfect ambiance while improving privacy and reducing heat gain."}
      image={heroImage}
      imageAlt={"Intelligent Motorized Curtains Interior"}
      primary={{ label: "Book a Free Consultation", href: "/contact" }}
      secondary={{ label: "Visit Our Experience Center", href: "/experience-center" }}
    />
  );
}
