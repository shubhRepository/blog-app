import mongoose, { Schema, Document, Model } from "mongoose";
import { IPost } from "@/types/post";

export interface IPostDocument extends Omit<IPost, "_id">, Document {}

const PostSchema: Schema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  category: { type: String, required: true },
  readingTime: { type: Number, required: true, default: 5 },
  content: { type: String, required: true },
  status: {
    type: String,
    enum: ["Draft", "Published", "Archived"],
    default: "Draft",
  },
  featuredImage: { type: String },
  tags: [{ type: String }],
  excerpt: { type: String },
  author: {
    name: { type: String, default: "Admin" },
    avatar: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    },
    role: { type: String, default: "Administrator" },
    bio: { type: String, default: "Site Administrator & Technical Writer" },
  },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export const Post: Model<IPostDocument> =
  mongoose.models.Post || mongoose.model<IPostDocument>("Post", PostSchema);
