"use client";

import Link from "next/link";
import Preview from "@/icons/Preview";
import Label from "@/components/admin/Label";
import SideCard from "@/components/admin/SideCard";
import TagsInput from "@/components/admin/TagsInput";
import FeaturedImageUpload from "@/components/admin/FeaturedImageUpload";
import ContentEditor from "@/components/admin/post-editor/ContentEditor";
import PublishingCard from "@/components/admin/post-editor/PublishingCard";
import { usePostForm } from "@/hooks/usePostForm";
import DropdownIcon from "@/icons/DropdownIcon";
import ClockIcon from "@/icons/ClockIcon";

const CATEGORIES = [
  "Architecture",
  "Frontend",
  "Backend Systems",
  "DevOps",
  "AI & ML",
  "Performance",
  "Security",
];

interface EditPostFormProps {
  post: {
    id: string;
    title: string;
    category: string;
    readingTime: number;
    content: string;
    status: "Draft" | "Published" | "Archived";
    featuredImage?: string;
    tags: string[];
    excerpt?: string;
  };
}

export default function EditPostForm({ post }: EditPostFormProps) {
  const initialData = {
    title: post.title,
    category: post.category,
    content: post.content,
    status: post.status,
    featuredImage: post.featuredImage || null,
    tags: post.tags,
    excerpt: post.excerpt || "",
  };

  const {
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
  } = usePostForm(initialData, post.id);

  return (
    <main className="flex-1 px-8 py-4 bg-gray-50">
      <div className="flex items-center justify-between mb-1 pb-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-indigo-600">Edit Post</h1>
        <Link
          href="/blogs"
          className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors"
        >
          <Preview />
          Switch to Reader Mode
        </Link>
      </div>
      <div className="flex gap-6 items-start mt-6">
        {/* Left column */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Title */}
          <div>
            <Label>Post Title</Label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a compelling title..."
              className="w-full px-4 py-3 text-xl text-gray-400 placeholder-gray-300 border border-gray-200 rounded-lg focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition bg-white font-light"
            />
          </div>

          {/* Category + Read time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Category</Label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <DropdownIcon />
              </div>
            </div>
            <div>
              <Label>Estimated Read Time</Label>
              <div className="relative">
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="e.g. 5 min"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition pr-10"
                />
                <ClockIcon />
              </div>
            </div>
          </div>

          {/* Content editor */}
          <div>
            <Label>Content</Label>
            <ContentEditor
              content={content}
              onChange={setContent}
              wordCount={wordCount}
              lastSaved={lastSaved}
            />
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-64 shrink-0 space-y-4">
          {/* Publishing card */}
          <PublishingCard
            status={status}
            onStatusChange={setStatus}
            saving={saving}
            onSave={handleSave}
          />

          {/* Featured image */}
          <SideCard>
            <Label>Featured Image</Label>
            <FeaturedImageUpload
              preview={featuredImage}
              onChange={setFeaturedImage}
            />
          </SideCard>

          {/* Tags */}
          <SideCard>
            <Label>Tags</Label>
            <TagsInput tags={tags} onChange={setTags} />
          </SideCard>

          {/* Excerpt */}
          <SideCard>
            <Label>Excerpt</Label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Write a short summary for search results..."
              rows={4}
              className="w-full px-3 py-2.5 text-sm text-gray-700 placeholder-gray-300 border border-gray-200 rounded-md focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition resize-none"
            />
          </SideCard>
        </div>
      </div>
    </main>
  );
}
