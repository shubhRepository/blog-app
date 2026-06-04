import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand column */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase mb-3">
            DevLog Platform
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Providing technical clarity for engineers since 2024. Built with
            efficiency in mind.
          </p>
          <p className="text-xs text-gray-400 mt-4 font-mono">
            © 2024 DevLog Platform. All rights reserved.
          </p>
        </div>

        {/* Links column */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
            Links
          </p>
          <ul className="space-y-2">
            {["Privacy Policy", "Terms of Service", "RSS Feed", "GitHub"].map(
              (item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Support column */}
        <div>
          <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-3">
            Support
          </p>
          <ul className="space-y-2">
            {["Documentation", "Support"].map((item) => (
              <li key={item}>
                <Link
                  href="#"
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          {/* Icon row matching the screenshot */}
          <div className="flex gap-3 mt-4 text-gray-400">
            <span className="text-lg">▶</span>
            <span className="text-lg font-mono">&lt;&gt;</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
