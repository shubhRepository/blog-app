"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Status, PostFormData } from "@/types/post";

export function usePostForm(initialData?: Partial<PostFormData & { readingTime?: number }>, postId?: string) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [category, setCategory] = useState(
    initialData?.category ?? "Architecture"
  );
  const [readTime, setReadTime] = useState(
    initialData?.readTime ?? initialData?.readingTime?.toString() ?? ""
  );
  const [content, setContent] = useState(initialData?.content ?? "");
  const [status, setStatus] = useState<Status>(
    initialData?.status ?? "Draft"
  );
  const [featuredImage, setFeaturedImage] = useState<string | null>(
    initialData?.featuredImage ?? null
  );
  const [tags, setTags] = useState<string[]>(
    initialData?.tags ?? ["architecture", "tutorial"]
  );
  const [excerpt, setExcerpt] = useState(initialData?.excerpt ?? "");
  const [lastSaved, setLastSaved] = useState<string>("Never");
  const [saving, setSaving] = useState(false);

  const wordCount =
    content.trim() === "" ? 0 : content.trim().split(/\s+/).length;

  const handleSave = async (publishStatus: Status) => {
    setSaving(true);
    const payload: PostFormData = {
      title,
      category,
      readTime,
      content,
      status: publishStatus,
      featuredImage,
      tags,
      excerpt,
    };

    try {
      const url = postId ? `/api/posts/${postId}` : "/api/posts";
      const method = postId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save post");
      }

      const savedPost = await res.json();
      setStatus(savedPost.status as Status);

      const now = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setLastSaved(now);

      if (publishStatus === "Published") {
        router.push("/admin");
      }
    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : "An error occurred while saving the post.";
      alert(msg);
    } finally {
      setSaving(false);
    }
  };

  return {
    title,
    setTitle,
    category,
    setCategory,
    readTime,
    setReadTime,
    content,
    setContent,
    status,
    setStatus,
    featuredImage,
    setFeaturedImage,
    tags,
    setTags,
    excerpt,
    setExcerpt,
    lastSaved,
    saving,
    wordCount,
    handleSave,
  };
}
