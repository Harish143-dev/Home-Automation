import { notFound, permanentRedirect } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getBackendUrl } from "@/lib/backend";
import { cn, stripHtml } from "@/lib/utils";
import { getProjectBySlug, getProjectImages, PROJECTS_DATA, slugifyProjectTitle } from "@/lib/projectsData";
import residentialProjectNames from "@/backend/src/config/residentialProjectNames.cjs";

const { getFormerResidentialProjectName, getPublicProjectRecord } = residentialProjectNames;

export const dynamic = "force-dynamic";
export const dynamicParams = true;

interface ProjectItem {
  id: string;
  title: string;
  category?: string;
  year?: string;
  description: string;
  images: string[];
}

const STATIC_PROJECTS: ProjectItem[] = [
  {
    id: "apartment-mumbai",
    title: "Apartment, Mumbai",
    category: "Residential Architecture",
    year: "2024",
    description: "A complete integration of synchronized motorized shades, backlit custom-engraved keypads, zone climate logic, and full audio-video app orchestration.",
    images: getProjectBySlug("apartment-mumbai")?.images.slice(0, 1) ?? []
  },
  {
    id: "villa-delhi",
    title: "Villa, Delhi",
    category: "Luxury Estate",
    year: "2023",
    description: "A four-storey architectural masterwork in Shanti Niketan designed by Morphogenesis, powered by an enterprise-grade automation backbone.",
    images: getProjectBySlug("shanti-niketan-villa-delhi")?.images.slice(0, 1) ?? []
  },
  {
    id: "farmhouse-delhi",
    title: "Farmhouse, Delhi",
    category: "Architectural Farmhouse",
    year: "2024",
    description: "Advanced architectural lighting controls, chiller-based HVAC integration, and secure electronic access control systems.",
    images: getProjectBySlug("farmhouse-delhi")?.images.slice(0, 1) ?? []
  }
];

async function getProject(slug: string): Promise<ProjectItem | null> {
  const normalizedSlug = getFormerResidentialProjectName(slug)?.slug ?? slug.toLowerCase();
  const masterMatch = getProjectBySlug(normalizedSlug);
  const staticMatch = STATIC_PROJECTS.find(
    (p) => p.id === normalizedSlug || slugifyProjectTitle(p.title) === normalizedSlug
  );

  // 1. Fetch from backend database
  try {
    const base = getBackendUrl();
    const res = base && await fetch(new URL('projects', base), { cache: 'no-store', signal: AbortSignal.timeout(4000) });
    const data = res?.ok ? await res.json() : null;
    if (data?.success && Array.isArray(data.data)) {
      const dbMatch = data.data.map(getPublicProjectRecord).find(
        (p: any) =>
          String(p.id) === normalizedSlug ||
          `db-project-${p.id}` === normalizedSlug ||
          `project-${p.id}` === normalizedSlug ||
          (p.slug || slugifyProjectTitle(p.title)) === normalizedSlug
      );
      if (dbMatch) {
        const catalogProject = masterMatch ?? getProjectBySlug(dbMatch.slug || slugifyProjectTitle(dbMatch.title));
        const legacyProject = staticMatch ?? STATIC_PROJECTS.find((p) => p.id === slugifyProjectTitle(dbMatch.title));
        const images = catalogProject
          ? getProjectImages(catalogProject, dbMatch.imageUrl)
          : legacyProject?.images ?? getProjectImages(undefined, dbMatch.imageUrl);

        let detectedCat = dbMatch.type ? `${dbMatch.type} Automation` : "Residential Automation";
        const lower = `${images[0] ?? ""} ${dbMatch.title}`.toLowerCase();
        if (lower.includes('hospitality')) detectedCat = "Hospitality Architecture";
        else if (lower.includes('commercial')) detectedCat = "Commercial Space";
        else if (lower.includes('restaurant')) detectedCat = "Dining & Hospitality";

        return {
          id: String(dbMatch.id),
          title: dbMatch.title,
          category: detectedCat,
          year: new Date(dbMatch.createdAt).getFullYear().toString(),
          description: dbMatch.description,
          images
        };
      }
    }
  } catch {
    // The committed portfolio is available when the API is offline.
  }

  if (staticMatch) return staticMatch;

  if (masterMatch) {
    return {
      id: masterMatch.slug,
      title: masterMatch.title,
      category: `${masterMatch.category} Automation`,
      year: "2024",
      description: masterMatch.description,
      images: masterMatch.images
    };
  }

  return null;
}

export async function generateStaticParams() {
  const allSlugs = new Set<string>();
  PROJECTS_DATA.forEach((p) => allSlugs.add(p.slug));
  STATIC_PROJECTS.forEach((p) => allSlugs.add(p.id));
  return Array.from(allSlugs).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const project = await getProject(params.slug);
  if (!project) return { title: "Project Not Found | AT Smart Living" };

  return {
    title: `${project.title} | AT Smart Living Projects`,
    description: stripHtml(project.description).slice(0, 160),
  };
}

export default async function ProjectDetailsPage(
  props: { params: Promise<{ slug: string }> }
) {
  const params = await props.params;
  const formerName = getFormerResidentialProjectName(params.slug);
  if (formerName) permanentRedirect(`/projects/${formerName.slug}/`);
  const project = await getProject(params.slug);

  if (!project) {
    notFound();
  }

  const cleanExcerpt = stripHtml(project.description);
  const isRichHtml = project.description.includes("<");
  const [featureImage, ...galleryImages] = project.images;

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative w-full pt-32 md:pt-40 pb-16 md:pb-24 px-6 sm:px-12 lg:px-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-white text-xs font-mono tracking-wider mb-6">
          {project.category || "Project Gallery"} {project.year && `• ${project.year}`}
        </div>
        <h1 className="max-w-5xl text-foreground text-3xl sm:text-5xl md:text-6xl font-light tracking-tight mb-8">
          {project.title}
        </h1>
        <p className="text-muted text-lg md:text-xl font-light leading-relaxed max-w-3xl">
          {cleanExcerpt}
        </p>
      </section>

      {featureImage && (
        <section aria-label="Project photos" className="w-full px-4 sm:px-8 md:px-16 lg:px-24 pb-20 md:pb-24">
          <div className="flex flex-col gap-8 md:gap-12 max-w-7xl mx-auto">
            <div className="w-full aspect-video sm:aspect-21/9 relative rounded-2xl overflow-hidden bg-secondary shadow-lg">
              <img
                src={featureImage}
                alt={`${project.title} Feature`}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            {galleryImages.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {galleryImages.map((image, index) => {
                  const isOddLast = galleryImages.length % 2 === 1 && index === galleryImages.length - 1;
                  return (
                    <div
                      key={image}
                      className={cn(
                        "w-full relative rounded-xl overflow-hidden bg-secondary group shadow-sm hover:shadow-md transition-shadow",
                        isOddLast ? "md:col-span-2 aspect-video sm:aspect-21/9" : "aspect-4/3"
                      )}
                    >
                      <img
                        src={image}
                        alt={`${project.title} Detail ${index + 1}`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Architectural Scope & Rich Content Section */}
      <section className="w-full px-6 sm:px-12 lg:px-24 pb-24 md:pb-32">
        <div className="max-w-4xl mx-auto bg-panel border border-border/80 rounded-3xl p-8 sm:p-12 md:p-16 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <h5 className="text-accent tracking-wider text-xs font-semibold !mb-0">
              Architectural Scope & Automation Highlights
            </h5>
          </div>
          <h2 className="text-foreground text-2xl sm:text-3xl font-light mb-8">
            Engineering & Design Specification
          </h2>

          <article
            className="prose max-w-none text-muted font-light leading-relaxed text-base sm:text-lg prose-headings:font-light prose-h2:text-2xl prose-h3:text-xl prose-p:mb-5 prose-p:leading-relaxed prose-ul:list-disc prose-ul:pl-6 prose-ul:my-5 prose-li:my-1.5 prose-strong:text-foreground prose-strong:font-medium prose-a:text-accent hover:prose-a:underline"
            dangerouslySetInnerHTML={{
              __html: isRichHtml ? project.description : `<p>${project.description}</p>`,
            }}
          />
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full bg-panel py-20 md:py-32 px-6 flex flex-col items-center text-center border-t border-border/40">
        <h2 className="text-foreground text-2xl sm:text-4xl font-light mb-6">Inspired by this project?</h2>
        <p className="text-muted text-lg md:text-xl font-light max-w-2xl mb-10 text-balance">
          Let us engineer a bespoke automation architecture tailored to your lifestyle and architectural preferences.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/contact" className="w-full sm:w-auto">
            <Button variant="interactive" size="lg" className="w-full sm:w-auto">
              Request Architectural Consultation
            </Button>
          </Link>
          <Link href="/projects" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              View All Projects
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
