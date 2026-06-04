import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import { postService } from "@/lib/services/postService";

export const dynamic = "force-dynamic";

export default async function Home() {
  const dbPosts = await postService.getAllPosts({ status: "Published" });

  // Seed database if empty
  const posts = dbPosts.length === 0
    ? await postService.seedPostsIfEmpty()
    : dbPosts;

  // Take the 3 most recently published posts
  const featured = posts
    .filter((p) => p.status === "Published")
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      category: p.category.toUpperCase(),
      date: new Date(p.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      title: p.title,
      description: p.excerpt || p.content.substring(0, 160) + "...",
      readingTime: p.readingTime,
    }));

  return (
    <>
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        {/* Hero */}
        <section className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Engineering Insights for the Modern Developer
          </h1>
          <p className="text-gray-500 text-base max-w-lg leading-relaxed">
            High-fidelity technical writing focused on precision, architectural
            patterns, and performance optimization.
          </p>
        </section>

        <hr className="border-gray-200 mb-12" />

        {/* Featured articles */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Featured Articles
            </h2>
            <Link
              href="/blogs"
              className="text-sm text-indigo-500 hover:text-indigo-600 font-medium transition-colors flex items-center gap-1"
            >
              View all posts →
            </Link>
          </div>

          {featured.length === 0 ? (
            <div className="text-center py-12 text-sm text-gray-400">
              No featured articles found.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featured.map((post) => (
                <BlogCard key={post.slug} {...post} />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
