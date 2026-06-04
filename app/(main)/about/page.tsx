import Accuracy from "@/icons/Accuracy";
import Clarity from "@/icons/Clarity";
import Performance from "@/icons/Performance";

const coreValues = [
  {
    icon: <Accuracy />,
    title: "Accuracy",
    description:
      "Verified technical content that works in production environments.",
  },
  {
    icon: <Clarity />,
    title: "Clarity",
    description:
      "Zero fluff. Concise explanations that respect your time and intelligence.",
  },
  {
    icon: <Performance />,
    title: "Performance",
    description:
      "Optimized reading experience across all devices and network speeds.",
  },
];

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-6 py-16">
      {/* ── Hero ── */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-4">
          About DevLog
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
          A platform engineered for technical precision, built by developers for
          the next generation of engineers.
        </p>
      </div>

      {/* ── Mission statement blockquote ── */}
      <div className="border-l-4 border-indigo-500 pl-6 mb-16">
        <p className="text-xs font-semibold tracking-widest text-indigo-500 uppercase mb-3">
          Mission Statement
        </p>
        <p className="text-gray-800 text-lg leading-relaxed">
          Our goal is to provide high-fidelity technical writing for modern
          developers. In an era of information overflow, DevLog acts as a
          curated vessel where clarity meets code. We prioritize the signal over
          the noise, ensuring that every article serves as a reliable reference
          for your engineering journey.
        </p>
      </div>

      {/* ── Core values ── */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {coreValues.map((value) => (
            <div
              key={value.title}
              className="border border-gray-200 rounded-lg p-6 bg-gray-50"
            >
              <div className="mb-4">{value.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
