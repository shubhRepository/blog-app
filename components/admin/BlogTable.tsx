"use client";

import { useState } from "react";
import { Post } from "@/types/post";
import TableFilters from "./table/TableFilters";
import TableHeader from "./table/TableHeader";
import TableRow from "./table/TableRow";
import TablePagination from "./table/TablePagination";

type Props = {
  posts: Post[];
};

const POSTS_PER_PAGE = 4;

export default function BlogTable({ posts }: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);

  const statuses = ["All Status", "Published", "Draft", "Archived"];

  const filtered = posts.filter((post) => {
    const matchSearch =
      search === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchStatus =
      statusFilter === "All Status" || post.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (val: string) => {
    setStatusFilter(val);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      {/* ── Filters bar ── */}
      <TableFilters
        search={search}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        statuses={statuses}
      />

      {/* ── Table Grid ── */}
      <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
        <TableHeader />

        {/* Rows */}
        {paginated.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            No posts match your filters.
          </div>
        ) : (
          paginated.map((post, i) => (
            <TableRow
              key={post.id}
              post={post}
              isLast={i === paginated.length - 1}
            />
          ))
        )}

        {/* Pagination Footer */}
        <TablePagination
          filteredCount={filtered.length}
          currentPage={currentPage}
          totalPages={totalPages}
          postsPerPage={POSTS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
