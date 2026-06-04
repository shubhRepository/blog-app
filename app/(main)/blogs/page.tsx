import BlogListClient from "@/components/blog/BlogListClient";
import { postService } from "@/lib/services/postService";
import { Blog } from "@/types/post";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  try {
    const dbPosts = await postService.getAllPosts({ status: "Published" });

    // Seed database if empty
    const posts = dbPosts.length === 0
      ? await postService.seedPostsIfEmpty()
      : dbPosts;

    const publishedOnly = posts.filter((p) => p.status === "Published");

    const blogs: Blog[] = publishedOnly.map((p) => ({
      slug: p.slug,
      category: p.category.toUpperCase(),
      readingTime: p.readingTime,
      title: p.title,
      description: p.excerpt || p.content.substring(0, 160) + "...",
      author: p.author.name,
      date: new Date(p.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      thumbnail:
        p.featuredImage ||
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    }));

    const categories = [...new Set(blogs.map((b) => b.category))];

    return (
      <main className="max-w-6xl mx-auto w-full px-6 py-10">
        {/* ── Sidebar + blog list (client) ── */}
        <BlogListClient blogs={blogs} categories={categories} />
      </main>
    );
  } catch (error) {
    console.error("Failed to fetch blogs from MongoDB on blogs page:", error);
    throw error;
  }
}
