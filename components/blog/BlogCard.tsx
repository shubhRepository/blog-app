import Link from "next/link";

type BlogCardProps = {
  slug: string;
  category: string;
  date: string;
  title: string;
  description: string;
  readingTime: number;
};

function CategoryIcon({ category }: { category: string }) {
  const icons: Record<string, string> = {
    ARCHITECTURE: "☰",
    PERFORMANCE: "⬡",
    FRONTEND: "▤",
  };
  return (
    <span className="text-gray-400 text-sm font-mono">
      {icons[category] ?? "◈"}
    </span>
  );
}

export default function BlogCard({
  slug,
  category,
  date,
  title,
  description,
  readingTime,
}: BlogCardProps) {
  return (
    <Link href={`/blogs/${slug}`} className="group block">
      <article className="h-full border border-gray-200 rounded-lg bg-gray-50 p-5 flex flex-col hover:border-gray-300 hover:bg-white transition-all duration-200">
        {/* Top row: category badge + date */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-semibold tracking-widest text-gray-500 uppercase font-mono bg-gray-200 px-2 py-0.5 rounded-sm">
            {category}
          </span>
          <span className="text-xs text-gray-400 font-mono">{date}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 leading-snug mb-3 group-hover:text-indigo-600 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed flex-1">
          {description}
        </p>

        {/* Bottom row: reading time + icon */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
          <span className="text-xs text-gray-400 font-mono">
            {readingTime} min read
          </span>
          <CategoryIcon category={category} />
        </div>
      </article>
    </Link>
  );
}
