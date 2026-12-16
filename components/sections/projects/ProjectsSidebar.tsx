"use client";

import { ShareButtons } from "@/components/ui/share-buttons";
import { getProjectBySlug } from "@/lib/projectsData";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

const FEATURED_PROJECTS = [
  {
    id: "feat-1",
    title: "Farmhouse, Delhi",
    category: "Residential",
    slug: "farmhouse-delhi-2",
  },
  {
    id: "feat-2",
    title: "Meta Corporate Office",
    category: "Commercial",
    slug: "meta-corporate-office-gurgaon",
  },
  {
    id: "feat-3",
    title: "Six Senses Fort Barwara",
    category: "Hospitality",
    slug: "six-senses-fort-barwara-rajasthan",
  },
  {
    id: "feat-4",
    title: "Nox Lounge & Dining",
    category: "Restaurant",
    slug: "nox-lounge-dining-mumbai",
  }
].map((project) => ({ ...project, image: getProjectBySlug(project.slug)?.image }));

const ONGOING_HOSPITALITY_PROJECTS = [
  {
    id: "ong-1",
    title: "The Oberoi Sukhvilas Spa Resort",
    location: "New Chandigarh",
    category: "Hospitality",
    status: "Ongoing",
    slug: "the-oberoi-sukhvilas-spa-resort-new-chandigarh",
  },
  {
    id: "ong-2",
    title: "The Leela Palace",
    location: "Udaipur",
    category: "Hospitality",
    status: "Ongoing",
    slug: "the-leela-palace-udaipur",
  },
  {
    id: "ong-3",
    title: "ITC Grand Bharat Luxury Retreat",
    location: "Gurugram",
    category: "Hospitality",
    status: "Ongoing",
    slug: "itc-grand-bharat-luxury-retreat-gurugram",
  },
  {
    id: "ong-4",
    title: "Taj Lakefront",
    location: "Bhopal",
    category: "Hospitality",
    status: "Ongoing",
    slug: "taj-lakefront-bhopal",
  }
].map((project) => ({ ...project, image: getProjectBySlug(project.slug)?.image }));

export function ProjectsSidebar() {
  return (
    <aside className="lg:col-span-3 flex flex-col gap-12 lg:sticky lg:top-32">

      {/* Social Sharing */}
      <div className="bg-transparent border border-border/60 rounded-xl p-6">
        <h4 className=" text-foreground mb-4 flex items-center gap-2">
          Share
        </h4>
        <ShareButtons />
      </div>

      {/* Featured Projects */}
      <div>
        <div className="flex items-center gap-4 mb-6">
          <h4 className=" text-foreground">Featured Projects</h4>
          <div className="h-[1px] flex-grow bg-border" />
        </div>
        <div className="flex flex-col gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.id}
              className="group relative w-full aspect-[16/9] rounded-xl overflow-hidden block bg-muted"
            >
              {project.image && (
                <>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                </>
              )}
              <div className="absolute bottom-0 left-0 w-full p-4">
                <span className={cn("tracking-[0.1em] text-xs mb-1 block", project.image ? "text-white/70" : "text-muted-foreground")}>
                  {project.category}
                </span>
                <h4 className={cn("group-hover:text-accent transition-colors", project.image ? "text-white" : "text-foreground")}>
                  {project.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Ongoing Projects in Hospitality */}
      <div>
        <div className="flex items-center gap-4 mb-6">
          <h3 className=" text-foreground">Ongoing Projects</h3>
          <div className="h-[1px] flex-grow bg-border" />
        </div>
        <div className="flex flex-col gap-5">
          {ONGOING_HOSPITALITY_PROJECTS.map((project) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.id}
              className="group flex items-center gap-4 hover:bg-muted/30 p-2 -ml-2 rounded-lg transition-colors"
            >
              <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0 bg-muted" aria-hidden={!project.image || undefined}>
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-accent tracking-wider block mb-0.5">
                  {project.category} • {project.location}
                </span>
                <h4 className=" text-foreground line-clamp-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h4>
                <span className="text-xs text-muted-foreground font-light mt-1">
                  {project.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </aside>
  );
}
