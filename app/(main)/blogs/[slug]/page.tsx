import LikeButton from "@/components/blog/LikeButton";
import { notFound } from "next/navigation";
import { postService } from "@/lib/services/postService";
import { BlogPost, ContentBlock } from "@/types/post";
import { Metadata } from "next";


function renderContent(blocks: ContentBlock[]) {
  return blocks.map((block, i) => {
    if (block.type === "paragraph") {
      return (
        <p key={i} className="text-gray-600 leading-relaxed text-[15px]">
          {block.text}
        </p>
      );
    }

    if (block.type === "heading") {
      return (
        <h2 key={i} className="text-xl font-bold text-gray-900 mt-2">
          {block.text}
        </h2>
      );
    }

    if (block.type === "code") {
      return (
        <div
          key={i}
          className="rounded-lg border border-gray-200 bg-gray-50 overflow-x-auto"
        >
          <pre className="p-5 text-sm font-mono text-gray-700 leading-relaxed whitespace-pre">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    }

    return null;
  });
}

function AuthorCard({ author }: { author: BlogPost["author"] }) {
  return (
    <div className="border border-gray-200 rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <img
            src={author.avatar}
            alt={author.name}
            className="w-14 h-14 rounded-full object-cover shrink-0 bg-gray-100"
          />
          <div>
            <h3 className="font-bold text-gray-900">{author.name}</h3>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              {author.bio}
            </p>
            {/* Social icons row */}
            <div className="flex gap-3 mt-3 text-gray-400">
              {/* Image/portfolio */}
              <button className="hover:text-gray-600 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                  />
                </svg>
              </button>
              {/* Link */}
              <button className="hover:text-gray-600 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
                  />
                </svg>
              </button>
              {/* At/email */}
              <button className="hover:text-gray-600 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm0 0c0 1.657 1.007 3 2.25 3S21 13.657 21 12a9 9 0 10-2.636 6.364M16.5 12V8.25"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <button className="text-xs font-semibold tracking-widest text-indigo-500 hover:text-indigo-700 transition-colors shrink-0">
          FOLLOW
        </button>
      </div>
    </div>
  );
}

function parseMarkdownToBlocks(markdown: string): ContentBlock[] {
  const lines = markdown.split("\n");
  const blocks: ContentBlock[] = [];
  let inCodeBlock = false;
  let codeContent: string[] = [];
  let codeLanguage = "";

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (inCodeBlock) {
        blocks.push({
          type: "code",
          language: codeLanguage || "javascript",
          code: codeContent.join("\n"),
        });
        codeContent = [];
        codeLanguage = "";
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLanguage = line.slice(3).trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent.push(line);
      continue;
    }

    if (line.startsWith("#")) {
      const text = line.replace(/^#+\s+/, "").trim();
      if (text) {
        blocks.push({ type: "heading", text });
      }
      continue;
    }

    const trimmed = line.trim();
    if (trimmed) {
      blocks.push({ type: "paragraph", text: trimmed });
    }
  }

  if (inCodeBlock && codeContent.length > 0) {
    blocks.push({
      type: "code",
      language: codeLanguage || "javascript",
      code: codeContent.join("\n"),
    });
  }

  return blocks;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const slugOrId = resolvedParams.slug;
  let title = "Blog Post";
  let description = "Read the latest tech insights.";

  try {
    const dbPost = await postService.getPostByIdOrSlug(slugOrId);
    if (dbPost) {
      title = dbPost.title;
      description = dbPost.excerpt || dbPost.content.substring(0, 150) + "...";
    }
  } catch (error) {
    console.error("Failed to load metadata for post:", error);
  }

  return {
    title: `${title} | DevLogs`,
    description,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slugOrId = resolvedParams.slug;

  let post: BlogPost | null = null;

  try {
    const dbPost = await postService.getPostByIdOrSlug(slugOrId);

    if (dbPost) {
      post = {
        slug: dbPost.slug,
        category: dbPost.category.toUpperCase(),
        readingTime: dbPost.readingTime,
        title: dbPost.title,
        author: {
          name: dbPost.author.name,
          avatar: dbPost.author.avatar,
          role: dbPost.author.role,
          bio: dbPost.author.bio,
        },
        publishedAt: new Date(dbPost.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        likes: dbPost.likes || 0,
        content: parseMarkdownToBlocks(dbPost.content),
      };
    }
  } catch (error) {
    console.error("Error loading blog details from MongoDB:", error);
    throw error;
  }

  if (!post) notFound();

  return (
    <main className="max-w-2xl mx-auto w-full px-6 py-10">
      {/* ── Category + reading time ── */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-semibold tracking-widest uppercase font-mono text-gray-500 border border-gray-200 px-2 py-0.5 rounded-sm">
          {post.category}
        </span>
        <span className="text-sm text-gray-400 font-mono">
          {post.readingTime} min read
        </span>
      </div>

      {/* ── Title ── */}
      <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-5">
        {post.title}
      </h1>

      {/* ── Author row ── */}
      <div className="flex items-center gap-3 mb-6">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="w-10 h-10 rounded-full object-cover bg-gray-100"
        />
        <div>
          <p className="text-sm font-semibold text-gray-800 font-sans">
            {post.author.name}
          </p>
          <p className="text-xs text-gray-400 font-mono">Published {post.publishedAt}</p>
        </div>
      </div>

      <hr className="border-gray-200 mb-8" />

      {/* ── Article content ── */}
      <div className="space-y-5">{renderContent(post.content)}</div>

      <hr className="border-gray-200 mt-10 mb-8" />

      {/* ── Like button (Client Component) ── */}
      <div className="flex justify-center mb-10">
        <LikeButton initialLikes={post.likes} />
      </div>

      {/* ── Author card ── */}
      <AuthorCard author={post.author} />
    </main>
  );
}
