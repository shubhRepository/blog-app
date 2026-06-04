import { notFound } from "next/navigation";
import { postService } from "@/lib/services/postService";
import EditPostForm from "./EditPostForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  let postData = null;

  try {
    const dbPost = await postService.getPostByIdOrSlug(id);

    if (dbPost) {
      postData = {
        id: dbPost._id,
        title: dbPost.title,
        category: dbPost.category,
        readingTime: dbPost.readingTime || 5,
        content: dbPost.content,
        status: dbPost.status,
        featuredImage: dbPost.featuredImage,
        tags: dbPost.tags || [],
        excerpt: dbPost.excerpt,
      };
    }
  } catch (error) {
    console.error("Error loading post for edit page:", error);
  }

  if (!postData) {
    notFound();
  }

  return <EditPostForm post={postData} />;
}
