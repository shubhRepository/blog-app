"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-8">
      {navLinks.map((link) => {
        const isActive =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm transition-colors relative ${
              isActive
                ? "text-gray-900 font-medium"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {link.label}
            {isActive && (
              <span className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-indigo-500" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
