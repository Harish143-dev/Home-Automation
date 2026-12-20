import { Metadata } from "next";
import { ProjectsHero } from "@/components/sections/projects/ProjectsHero";
import { ProjectsLayout } from "@/components/sections/projects/ProjectsLayout";
import { ProjectGrid } from "@/components/sections/projects/ProjectGrid";
import { ProjectsSidebar } from "@/components/sections/projects/ProjectsSidebar";
import { ConsultationForm } from "@/components/sections/projects/ConsultationForm";
import { NewsletterSignup } from "@/components/sections/projects/NewsletterSignup";
import { AwardsSection } from "@/components/sections/home/AwardsSection";

export const metadata: Metadata = {
  title: "Proud Projects",
  description: "Explore our portfolio of luxury residential and commercial automation projects.",
};

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const { category } = await searchParams;
  return (
    <main className="relative bg-background text-foreground min-h-screen">
      <ProjectsHero />

      <ProjectsLayout>
        <ProjectGrid key={typeof category === "string" ? category : "all"} initialCategory={typeof category === "string" ? category : undefined} />
        <ProjectsSidebar />
      </ProjectsLayout>

      <AwardsSection />

      <ConsultationForm />
      <NewsletterSignup />
    </main>
  );
}

