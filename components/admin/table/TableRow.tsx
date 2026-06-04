"use client";

import Link from "next/link";
import ActionsMenu from "../ActionsMenu";
import { Post, Status } from "@/types/post";

const statusStyles: Record<Status, string> = {
  Published: "bg-green-100 text-green-700 border border-green-200",
  Draft: "bg-gray-100 text-gray-600 border border-gray-300",
  Archived: "bg-orange-600 text-white",
};

interface TableRowProps {
  post: Post;
  isLast: boolean;
}

export default function TableRow({ post, isLast }: TableRowProps) {
  return (
    <div
      className={`grid grid-cols-[1fr_120px_160px_140px_60px] px-5 py-4 items-center ${
        !isLast ? "border-b border-gray-100" : ""
      } hover:bg-gray-50 transition-colors`}
    >
      {/* Title + tags */}
      <div>
        <Link
          href={`/admin/posts/${post.id}/edit`}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          {post.title}
        </Link>
        <p className="text-xs text-gray-400 mt-0.5 font-mono">
          {post.tags.join(", ")}
        </p>
      </div>

      <div>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${
            statusStyles[post.status]
          }`}
        >
          {post.status}
        </span>
      </div>
      <div className="text-sm text-gray-600">{post.author}</div>
      <div className="text-sm text-gray-500">{post.date}</div>
      <div className="flex justify-center">
        <ActionsMenu postId={post.id} />
      </div>
    </div>
  );
}
