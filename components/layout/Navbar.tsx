import Link from "next/link";
import NavLinks from "./NavLinks";
import Preview from "@/icons/Preview";

export default function Navbar() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="text-lg font-bold text-gray-900 tracking-tight"
        >
          DevLog
        </Link>
        <NavLinks />
        <Link
          href="/admin"
          className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors"
        >
          <Preview />
          Switch to Author Mode
        </Link>
      </div>
    </header>
  );
}
