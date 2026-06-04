import { connectDB } from "@/lib/db";
import { Post, IPostDocument } from "@/models/Post";
import { IPost, Status, SeedPostInput } from "@/types/post";
import mongoose, { QueryFilter } from "mongoose";
import { UNIFIED_SEED_POSTS } from "@/lib/seedData";

function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
}

export const postService = {
  async connect() {
    return connectDB();
  },

  async getAllPosts(
    filter: QueryFilter<IPostDocument> = {}
  ): Promise<IPost[]> {
    await this.connect();
    const posts = await Post.find(filter).sort({ createdAt: -1 }).lean();
    return posts.map((p) => ({
      ...p,
      _id: p._id.toString(),
    })) as unknown as IPost[];
  },

  async getPostByIdOrSlug(idOrSlug: string): Promise<IPost | null> {
    await this.connect();
    const isObjectId = mongoose.Types.ObjectId.isValid(idOrSlug);
    const query = isObjectId
      ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug }] }
      : { slug: idOrSlug };
    const post = await Post.findOne(query).lean();
    if (!post) return null;
    return {
      ...post,
      _id: post._id.toString(),
    } as unknown as IPost;
  },

  async createPost(
    data: Partial<IPost> & { readTime?: string }
  ): Promise<IPost> {
    await this.connect();
    const {
      title,
      category,
      readTime,
      content,
      status,
      featuredImage,
      tags,
      excerpt,
    } = data;

    if (!title || !content) {
      throw new Error("Title and Content are required");
    }

    const baseSlug = slugify(title) || "untitled-post";
    let slug = baseSlug;
    let count = 1;

    while (await Post.findOne({ slug })) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    const parsedMinutes =
      parseInt(readTime || "") ||
      Math.max(1, Math.ceil(content.split(/\s+/).length / 200));

    const newPost = await Post.create({
      title,
      slug,
      category: category || "Architecture",
      readingTime: parsedMinutes,
      content,
      status: status || "Draft",
      featuredImage: featuredImage || undefined,
      tags: tags || [],
      excerpt: excerpt || undefined,
    });

    return newPost.toObject() as unknown as IPost;
  },

  async updatePost(
    idOrSlug: string,
    data: Partial<IPost> & { readTime?: string }
  ): Promise<IPost | null> {
    await this.connect();
    const isObjectId = mongoose.Types.ObjectId.isValid(idOrSlug);
    const query = isObjectId
      ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug }] }
      : { slug: idOrSlug };
    const post = await Post.findOne(query);

    if (!post) return null;

    const {
      title,
      category,
      readTime,
      content,
      status,
      featuredImage,
      tags,
      excerpt,
    } = data;

    if (title !== undefined) post.title = title;
    if (category !== undefined) post.category = category;
    if (content !== undefined) post.content = content;
    if (status !== undefined) post.status = status as Status;
    if (featuredImage !== undefined)
      post.featuredImage = featuredImage || undefined;
    if (tags !== undefined) post.tags = tags;
    if (excerpt !== undefined) post.excerpt = excerpt || undefined;

    if (readTime !== undefined) {
      const parsedMinutes =
        parseInt(readTime) ||
        Math.max(
          1,
          Math.ceil((content || post.content).split(/\s+/).length / 200)
        );
      post.readingTime = parsedMinutes;
    }

    await post.save();
    return post.toObject() as unknown as IPost;
  },

  async deletePost(idOrSlug: string): Promise<boolean> {
    await this.connect();
    const isObjectId = mongoose.Types.ObjectId.isValid(idOrSlug);
    const query = isObjectId
      ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug }] }
      : { slug: idOrSlug };
    const result = await Post.deleteOne(query);
    return result.deletedCount > 0;
  },

  async seedPostsIfEmpty(mockPosts: SeedPostInput[] = UNIFIED_SEED_POSTS): Promise<IPost[]> {
    await this.connect();
    const count = await Post.countDocuments();
    if (count > 0) {
      return this.getAllPosts();
    }

    const seeded = mockPosts.map((p) => ({
      title: p.title,
      slug: p.slug || (p.title
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w\-]+/g, "")),
      category: p.category || "Architecture",
      readingTime: p.readingTime || 5,
      content: p.content || `This is seed content for "${p.title}". Zero-downtime performance and clean software architecture are essential to enterprise software lifecycle.`,
      status: p.status as Status,
      tags: p.tags,
      author: typeof p.author === "string" ? {
        name: p.author,
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
        role: "Author",
        bio: "Author bio description",
      } : p.author,
      createdAt: p.date ? new Date(p.date) : (p.createdAt || new Date()),
    }));

    await Post.insertMany(seeded);
    return this.getAllPosts();
  },
};
