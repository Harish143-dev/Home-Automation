import { notFound } from "next/navigation";
import { Metadata } from "next";
import { builtInPosts, getPublishedPosts } from "@/lib/publishedBlogs";
import BlogDetailHeader from "@/components/sections/blog/BlogDetailHeader";
import BlogDetailContent from "@/components/sections/blog/BlogDetailContent";
import BlogDetailSidebar from "@/components/sections/blog/BlogDetailSidebar";

export const dynamic = "force-dynamic";

async function getPost(slug: string) {
  const builtIn = builtInPosts.find((post) => post.slug === slug);
  if (builtIn) return { post: builtIn, posts: builtInPosts };

  const posts = await getPublishedPosts();
  return { post: posts.find((post) => post.slug === slug || post.id === slug), posts };
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const params = await props.params;
  const { post } = await getPost(params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
  };
}

export default async function BlogPostPage(
  props: { params: Promise<{ slug: string }> }
) {
  const params = await props.params;
  const { post, posts } = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="relative bg-background text-foreground min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 px-6 sm:px-10 lg:px-20 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Main Content Column (Left) */}
        <div className="lg:col-span-9 flex flex-col">
          <BlogDetailHeader post={post} />
          <BlogDetailContent post={post} />
        </div>

        {/* Sidebar Column (Right) */}
        <BlogDetailSidebar posts={posts} currentSlug={post.slug} />
      </div>
    </main>
  );
}
