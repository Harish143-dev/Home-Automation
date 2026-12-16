import { Metadata } from "next";
import BlogHero from "@/components/sections/blog/BlogHero";
import BlogLayout from "@/components/sections/blog/BlogLayout";
import BlogGrid from "@/components/sections/blog/BlogGrid";
import BlogSidebar from "@/components/sections/blog/BlogSidebar";
import { ConsultationForm } from "@/components/sections/projects/ConsultationForm";
import { NewsletterSignup } from "@/components/sections/projects/NewsletterSignup";
import { getPublishedPosts } from "@/lib/publishedBlogs";

export const metadata: Metadata = {
  title: "Insights",
  description: "Thought leadership in intelligent living, luxury automation, and architectural technology.",
};

export default async function BlogPage({ searchParams }: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const [posts, filters] = await Promise.all([getPublishedPosts(), searchParams]);
  return (
    <main className="relative bg-background text-foreground min-h-screen">
      {/* Centered Banner Hero */}
      <BlogHero />
      
      {/* Main Grid + Sidebar Layout */}
      <BlogLayout>
        <BlogGrid key={JSON.stringify(filters)} articles={posts} initialSearch={filters.search} initialCategory={filters.category} />
        <BlogSidebar blogs={posts} />
      </BlogLayout>

      {/* Get Free Consultant Form Section */}
      <ConsultationForm />

      {/* Sign up for newsletter */}
      <NewsletterSignup />
    </main>
  );
}
