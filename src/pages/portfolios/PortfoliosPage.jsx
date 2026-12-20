import { motion } from 'framer-motion';
import { freelanceIdeasData } from '../../data/aarnaData';
import InkReveal from '../../components/motion/InkReveal';

const IDEA_FILTERS = [
  { id: 'All', label: 'All 8 Ideas' },
  { id: 'Media & Video', label: 'Media & Video' },
  { id: 'Design', label: 'Design' },
  { id: 'Tech & Digital', label: 'Tech & Digital' },
  { id: 'Growth & Content', label: 'Growth & Content' },
  { id: 'Open Track', label: 'Other Ideas' },
];

const ACCENT_MAP = {
  vermilion: {
    num: 'text-vermilion',
    dot: 'bg-vermilion',
    pill: 'bg-vermilion/15 border-vermilion/30 text-[#FF8A7A]',
  },
  cobalt: {
    num: 'text-[#7AA2FF]',
    dot: 'bg-cobalt',
    pill: 'bg-cobalt/20 border-cobalt/35 text-[#A5C0FF]',
  },
  ochre: {
    num: 'text-ochre',
    dot: 'bg-ochre',
    pill: 'bg-ochre/15 border-ochre/30 text-[#F1C26B]',
  },
  emerald: {
    num: 'text-[#34D399]',
    dot: 'bg-emerald',
    pill: 'bg-emerald/15 border-emerald/30 text-[#6EE7B7]',
  },
};

export default function PortfoliosPage({
  activePortfolioFilter,
  setActivePortfolioFilter,
  onInspectIdea,
  onOpenConnect,
}) {
  const filteredIdeas =
    activePortfolioFilter === 'All'
      ? freelanceIdeasData
      : freelanceIdeasData.filter((item) => item.group === activePortfolioFilter);

  return (
    <section
      id="page-portfolios"
      className="page-view-enter grid-ink text-paper pt-24 md:pt-32 pb-20 sm:pb-24 overflow-x-clip relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <p className="font-hand text-xl sm:text-2xl text-ochre leading-none mb-2">
          04 / freelancing ideas &amp; creator gigs
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <h1 className="font-sans font-extrabold uppercase text-[clamp(2.25rem,9vw,5.1rem)] leading-[0.9] tracking-[-0.045em] text-paper">
              Freelance Ideas.
              <span className="block font-serif italic font-normal normal-case tracking-[-0.02em] text-[1.12em] text-paper/95 mt-1">
                Turn Skills into Income.
              </span>
            </h1>
            <p className="text-sm sm:text-base text-ink-dark-muted max-w-xl mt-4 leading-relaxed">
              Interested in editing, design, web builds, writing, or have your own unique
              freelancing idea? Pick a track below and connect with us to collaborate.
            </p>
          </div>
          <p className="font-hand text-2xl text-vermilion leading-none md:pb-2 shrink-0">
            got a skill? connect with us &#8599;
          </p>
        </div>

        {/* Category Filters with smooth layoutId indicator */}
        <div
          id="portfolio-filter-bar"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mb-10 pb-1"
        >
          {IDEA_FILTERS.map((f) => {
            const act = activePortfolioFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActivePortfolioFilter(f.id)}
                className={`relative shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  act
                    ? 'text-ink'
                    : 'text-paper/70 border border-white/14 bg-white/[0.04] hover:text-paper'
                }`}
              >
                {act && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-paper"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* 8 Freelancing Idea Cards */}
        <div id="portfolios-grid" className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredIdeas.map((idea, idx) => {
            const tone = ACCENT_MAP[idea.accent] || ACCENT_MAP.cobalt;
            const isFeatured = !!idea.featured;

            return (
              <InkReveal key={idea.id} delay={(idx % 2) * 0.05}>
                <article
                  id={`idea-${idea.id}`}
                  className={`h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors ${
                    isFeatured
                      ? 'bg-gradient-to-br from-[#1C1B18] via-[#191922] to-[#1A1622] border border-ochre/40 shadow-[0_18px_42px_rgba(212,150,42,0.12)]'
                      : 'surface-ink hover:border-white/28'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] tabular-nums ${tone.num}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${tone.dot}`} />
                        {idea.num} / {idea.group}
                      </span>
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full border text-[10px] font-semibold ${
                          isFeatured ? tone.pill : 'bg-white/[0.06] border-white/12 text-paper/75'
                        }`}
                      >
                        {idea.turnaround}
                      </span>
                    </div>

                    <h2 className="font-sans font-extrabold text-xl sm:text-2xl tracking-[-0.025em] text-paper mt-4 leading-snug">
                      {idea.title}
                    </h2>
                    <p className="font-serif italic text-base sm:text-lg text-paper/80 mt-1">
                      {idea.subtitle}
                    </p>
                    <p className="text-sm text-ink-dark-muted leading-relaxed mt-3">
                      {idea.desc}
                    </p>

                    {/* Key Deliverables / Skill Chips */}
                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {idea.deliverables.map((d) => (
                        <span
                          key={d}
                          className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] sm:text-[11px] font-medium text-paper/85"
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    <p className="text-[11px] font-medium text-paper/45 mt-4">
                      {idea.format}
                    </p>
                  </div>

                  {/* Clean Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onInspectIdea(idea.id)}
                      className="text-xs font-semibold text-paper/75 hover:text-paper transition-colors cursor-pointer"
                    >
                      View Details &#8599;
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenConnect(idea.id)}
                      className={`tactile px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isFeatured
                          ? 'bg-ochre text-ink hover:bg-paper'
                          : 'bg-paper text-ink hover:bg-vermilion hover:text-white'
                      }`}
                    >
                      {idea.ctaLabel} &rarr;
                    </button>
                  </div>
                </article>
              </InkReveal>
            );
          })}
        </div>

        {/* Closing Connect CTA Banner */}
        <InkReveal className="mt-14 rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-cobalt via-cobalt to-[#0E2457] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75 mb-1.5">
              Open Collaboration
            </p>
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-white">
              Have another freelancing idea in mind?
            </h3>
            <p className="text-sm sm:text-base text-white/80 mt-1.5 max-w-xl">
              Interested in editing, design, dev, or something completely different?
              Connect with AARNA and let&apos;s turn your skill into real projects.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenConnect('custom-idea')}
            className="tactile shrink-0 w-full sm:w-auto px-7 py-3.5 rounded-full bg-paper text-ink hover:bg-ink hover:text-paper font-semibold text-sm shadow-xl transition-colors cursor-pointer"
          >
            Connect With Us &rarr;
          </button>
        </InkReveal>
      </div>
    </section>
  );
}
