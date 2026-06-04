export type Status = "Draft" | "Published" | "Archived";

export interface PostFormData {
  title: string;
  category: string;
  readTime: string;
  content: string;
  status: Status;
  featuredImage: string | null;
  tags: string[];
  excerpt: string;
}

export interface IPost {
  _id: string;
  title: string;
  slug: string;
  category: string;
  readingTime: number;
  content: string;
  status: Status;
  featuredImage?: string;
  tags: string[];
  excerpt?: string;
  author: {
    name: string;
    avatar: string;
    role: string;
    bio: string;
  };
  likes: number;
  createdAt: Date;
}

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "code"; language: string; code: string };

export interface BlogPost {
  slug: string;
  category: string;
  readingTime: number;
  title: string;
  author: {
    name: string;
    avatar: string;
    role: string;
    bio: string;
  };
  publishedAt: string;
  likes: number;
  content: ContentBlock[];
}

export interface Blog {
  slug: string;
  category: string;
  readingTime: number;
  title: string;
  description: string;
  author: string;
  date: string;
  thumbnail: string;
}

export interface Post {
  id: string;
  title: string;
  tags: string[];
  status: Status;
  author: string;
  date: string;
}

export interface SeedPostInput {
  title: string;
  status: string;
  tags: string[];
  author: string | { name: string; avatar: string; role: string; bio: string };
  date?: string;
  createdAt?: Date;
  slug?: string;
  category?: string;
  readingTime?: number;
  content?: string;
}

export interface IconProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  strokeWidth?: string | number;
}
