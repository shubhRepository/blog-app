import BlogTable from "@/components/admin/BlogTable";
import Preview from "@/icons/Preview";
import Link from "next/link";
import { postService } from "@/lib/services/postService";
import { Post } from "@/types/post";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  try {
    const dbPosts = await postService.seedPostsIfEmpty();
    const posts: Post[] = dbPosts.map((p) => ({
      id: p._id,
      title: p.title,
      tags: p.tags,
      status: p.status,
      author: p.author.name,
      date: new Date(p.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    }));

    return (
      <main className="flex-1 px-8 py-4">
        {/* ── Top bar ── */}
        <div className="flex items-center justify-between mb-1 pb-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-indigo-600">Admin Panel</h1>
          <Link
            href="/blogs"
            className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors"
          >
            <Preview />
            Switch to Reader Mode
          </Link>
        </div>

        {/* ── Section header ── */}
        <div className="flex items-start justify-between mb-6 mt-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Content Library</h2>
            <p className="text-sm text-gray-500 mt-1">
              Review and manage your technical blog posts.
            </p>
          </div>
          <Link
            href="/admin/posts/new"
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-mono font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            + Create New Post
          </Link>
        </div>

        {/* ── Blog table (Client Component) ── */}
        <BlogTable posts={posts} />
      </main>
    );
  } catch (error) {
    console.error("Failed to fetch posts from MongoDB in admin panel:", error);
    throw error;
  }
}
