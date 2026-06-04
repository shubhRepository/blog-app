import DeleteIcon from "@/icons/DeleteIcon";
import EditIcon from "@/icons/EditIcon";
import MoreVert from "@/icons/MoreVert";
import Preview from "@/icons/Preview";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function ActionsMenu({ postId }: { postId: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleDelete = async () => {
    setOpen(false);
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await fetch(`/api/posts/${postId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to delete post");
      }

      router.refresh();
    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : "An error occurred while deleting the post.";
      alert(msg);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((p) => !p)}
        className="p-1.5 rounded hover:bg-gray-100 text-gray-500 transition-colors"
      >
        <MoreVert />
      </button>

      {open && (
        <div className="absolute right-0 z-10 mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
          <Link
            href={`/admin/posts/${postId}/edit`}
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
            onClick={() => setOpen(false)}
          >
            <EditIcon />
            Edit
          </Link>
          <Link
            href={`/blogs/${postId}`}
            target="_blank"
            className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
            onClick={() => setOpen(false)}
          >
            <Preview />
            View
          </Link>
          <hr className="my-1 border-gray-100" />
          <button
            className="flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 w-full text-left"
            onClick={handleDelete}
          >
            <DeleteIcon />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
