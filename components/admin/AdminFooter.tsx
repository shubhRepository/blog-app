const footerSections = [
  {
    title: "DevLog Platform",
    links: ["© 2024 DevLog Platform. All rights reserved."],
    isText: true,
  },
  {
    title: "Resources",
    links: ["Documentation", "Support", "RSS Feed"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "GitHub"],
  },
];

export default function AdminFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-auto">
      <div className="px-8 py-8 grid grid-cols-3 gap-8">
        {footerSections.map((section) => (
          <div key={section.title}>
            <p className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-3">
              {section.title}
            </p>
            {section.isText ? (
              <p className="text-sm text-gray-500">{section.links[0]}</p>
            ) : (
              <ul className="space-y-1.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </footer>
  );
}
