import { BarChart3, FileDown, ShieldCheck, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Fuzzy Smart Search',
    description:
      'Find companies even with minor typos using weighted Fuse.js matching across current and previous names.',
  },
  {
    icon: ShieldCheck,
    title: 'Exact CIN & LLPIN Lookup',
    description:
      'Locate registered entities instantly with prioritized exact corporate identification number matching.',
  },
  {
    icon: BarChart3,
    title: 'Visual Analytics',
    description:
      'Inspect live status distribution, top registered states, decade-wise incorporation trends, and top capital.',
  },
  {
    icon: FileDown,
    title: 'CSV & PDF Exports',
    description:
      'Download filtered results or bookmarked shortlists cleanly in spreadsheet or landscape PDF format.',
  },
];

const FeatureHighlights = ({ darkMode }) => {
  const cardClass = darkMode
    ? 'border-[#294638] bg-[#172820] hover:border-[#A7D7B5]/60'
    : 'border-[#D7EADF] bg-white hover:border-[#164E3B]/40';
  const headingClass = darkMode ? 'text-[#A7D7B5]' : 'text-[#164E3B]';
  const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#5A7065]';

  return (
    <section className="animate-fade-up animate-delay-200 mt-16">
      <div className="mb-8 text-center">
        <span
          className={`inline-block rounded-full bg-[#D6A84F]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
            darkMode ? 'text-[#D6A84F]' : 'text-[#9A6F1C]'
          }`}
        >
          Core Capabilities
        </span>
        <h2 className={`mt-3 text-2xl font-bold sm:text-3xl ${headingClass}`}>
          Built for Fast Company Research
        </h2>
        <p className={`mx-auto mt-2 max-w-2xl text-sm sm:text-base ${mutedTextClass}`}>
          Everything you need to look up, evaluate, organize, and export Indian
          corporate records from one clean workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className={`group rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${cardClass}`}
            >
              <div className="mb-4 inline-flex rounded-xl bg-[#E8F3EC] p-3 text-[#164E3B] transition-transform duration-300 group-hover:scale-105">
                <Icon size={22} />
              </div>

              <h3 className={`text-base font-bold ${headingClass}`}>
                {feature.title}
              </h3>

              <p className={`mt-2 text-sm leading-6 ${mutedTextClass}`}>
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FeatureHighlights;
