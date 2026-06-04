"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Avatar from "@/icons/Avatar";
import Pagination from "./Pagination";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Blog } from "@/types/post";
import SearchIcon from "@/icons/SearchIcon";

type Props = {
  blogs: Blog[];
  categories: string[];
};

const POSTS_PER_PAGE = 3;

function CategoryBadge({ category }: { category: string }) {
  return (
    <span className="text-xs font-semibold tracking-widest uppercase font-mono text-gray-500">
      {category}
    </span>
  );
}

function BlogRow({ blog }: { blog: Blog }) {
  return (
    <Link href={`/blogs/${blog.slug}`} className="group block">
      <article className="flex gap-0 border border-gray-200 rounded-lg overflow-hidden bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-200">
        {/* Thumbnail */}
        <div className="w-48 shrink-0 bg-gray-100 overflow-hidden">
          <img
            src={blog.thumbnail}
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between p-5 flex-1">
          {/* Top: category + reading time */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <CategoryBadge category={blog.category} />
              <span className="text-xs text-gray-400 font-mono">
                {blog.readingTime} min read
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 leading-snug mb-2 group-hover:text-indigo-600 transition-colors">
              {blog.title}
            </h2>

            <p className="text-sm text-gray-500 leading-relaxed">
              {blog.description}
            </p>
          </div>

          {/* Bottom: author + date */}
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
              <Avatar />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">{blog.author}</p>
              <p className="text-xs text-gray-400">{blog.date}</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default function BlogListClient({ blogs, categories }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const search = searchParams.get("search") || "";
  const activeCategory = searchParams.get("category") || "All Posts";
  const pageParam = searchParams.get("page");
  const currentPage = pageParam ? parseInt(pageParam) || 1 : 1;

  const [searchVal, setSearchVal] = useState(search);

  // Sync local input text when URL query param changes
  useEffect(() => {
    setSearchVal(search);
  }, [search]);

  // Filter by category + search
  const filtered = blogs.filter((blog) => {
    const matchesCategory =
      activeCategory === "All Posts" ||
      blog.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      search === "" ||
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  const handleCategory = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat && cat !== "All Posts") {
      params.set("category", cat);
    } else {
      params.delete("category");
    }
    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSearch = (val: string) => {
    setSearchVal(val);
    const params = new URLSearchParams(searchParams.toString());
    if (val) {
      params.set("search", val);
    } else {
      params.delete("search");
    }
    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="space-y-6">
      {/* ── Page header ── */}
      <div className="flex items-start justify-between gap-8 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Technical Insights
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Refined documentation and engineering deep-dives for the modern
            developer.
          </p>
        </div>

        {/* Search Input bound to state */}
        <div className="relative w-72 shrink-0">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm placeholder-gray-400 bg-white text-gray-700 outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
            placeholder="Search articles..."
          />
        </div>
      </div>

      <div className="flex gap-8 mt-8">
        {/* ── Sidebar categories ── */}
        <aside className="w-48 shrink-0">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-3">
            Categories
          </p>
          <ul className="space-y-1">
            {["All Posts", ...categories].map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => handleCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    activeCategory === cat
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* ── Blog list ── */}
        <div className="flex-1 min-w-0">
          {paginated.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-sm">
              No articles found for &quot;{search}&quot;
            </div>
          ) : (
            <div className="space-y-4">
              {paginated.map((blog) => (
                <BlogRow key={blog.slug} blog={blog} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}
