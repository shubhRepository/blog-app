import ContactForm from "@/components/contact/ContactForm";
import Github from "@/icons/Github";
import { ImageIcon } from "@/icons/ImageIcon";
import Network from "@/icons/Network";
import InfoIcon from "@/icons/InfoIcon";

const offices = [
  {
    city: "San Francisco",
    lines: ["44 Tehama St", "San Francisco, CA 94105", "United States"],
  },
  {
    city: "London",
    lines: ["12-14 High St", "London, E1 7AY", "United Kingdom"],
  },
];

const connectLinks = [
  {
    label: "Follow us on GitHub",
    href: "#",
    icon: <Github />,
  },
  {
    label: "Developer Documentation",
    href: "#",
    icon: <ImageIcon />,
  },
  {
    label: "Subscribe to RSS",
    href: "#",
    icon: <Network />,
  },
];

export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-6 py-16">
      {/* ── Page header ── */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-3">
          Get in touch
        </h1>
        <p className="text-gray-500 leading-relaxed max-w-lg">
          Have questions about our technical content or looking to collaborate?
          Reach out through the form below or connect with us on social media.
          We respond within 24 business hours.
        </p>
      </div>

      {/* ── Two-column layout: form + sidebar ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left — contact form (Client Component) */}
        <ContactForm />

        {/* Right — offices + connect */}
        <aside className="space-y-8">
          {/* Offices */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase mb-4">
              Offices
            </p>
            <div className="space-y-5">
              {offices.map((office) => (
                <div
                  key={office.city}
                  className="border-l-2 border-gray-200 pl-4"
                >
                  <h3 className="font-bold text-gray-900 mb-1">
                    {office.city}
                  </h3>
                  {office.lines.map((line) => (
                    <p key={line} className="text-sm text-gray-500">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Connect links */}
          <div>
            <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase mb-4">
              Connect
            </p>
            <div className="space-y-2">
              {connectLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-sm text-gray-700 hover:border-gray-300 hover:bg-white transition-all"
                >
                  {link.icon}
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Support hours notice */}
          <div className="border border-gray-200 rounded-lg bg-gray-50 p-4 flex gap-3">
            <InfoIcon className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-gray-700 font-mono mb-1">
                Standard Support Hours
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Monday—Friday: 9am—5pm PST. Inquiries received over the weekend
                will be addressed on Monday.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
