"use client";

import ListItemIcon from "@/icons/ListItemIcon";
import PlusIcon from "@/icons/PlusIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  {
    label: "Posts",
    href: "/admin",
    icon: <ListItemIcon />,
  },
  {
    label: "Create New",
    href: "/admin/posts/new",
    icon: <PlusIcon />,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 bg-white flex flex-col min-h-screen">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-gray-100">
        <p className="text-sm font-bold text-indigo-600">Admin Panel</p>
        <p className="text-xs text-gray-400 mt-0.5">Manage Content</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/admin"
              ? pathname === "/admin/posts" || pathname === "/admin"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <span className={isActive ? "text-indigo-500" : "text-gray-400"}>
                {link.icon}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
