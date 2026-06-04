import { NextResponse } from "next/server";
import { postService } from "@/lib/services/postService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newPost = await postService.createPost(body);
    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    console.error("Error creating post:", error);
    const message = error instanceof Error ? error.message : "Failed to create post";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const posts = await postService.getAllPosts();
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error listing posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}
