import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import InkReveal from '../../components/motion/InkReveal';
import { JOURNEY_PHOTOS } from '../../data/homePhotos';

function SquareCard({
  children,
  restRotate,
  scrollProgress,
  scrollXRange,
  scrollYRange,
  scrollRotRange,
  stamp,
  accentClass,
  gridClass = '',
  isMobile = false,
}) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const rX = useMotionValue(0);
  const rY = useMotionValue(0);
  const springRX = useSpring(rX, { stiffness: 220, damping: 20 });
  const springRY = useSpring(rY, { stiffness: 220, damping: 20 });

  const sX = useTransform(scrollProgress, [0, 0.5, 1], scrollXRange);
  const sY = useTransform(scrollProgress, [0, 0.5, 1], scrollYRange);
  const sRot = useTransform(scrollProgress, [0, 0.5, 1], scrollRotRange);

  const handleMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rX.set(-ny * 10);
    rY.set(nx * 10);
  };

  const handleLeave = () => {
    setHovered(false);
    rX.set(0);
    rY.set(0);
  };

  const mY = useTransform(scrollProgress, [0, 0.5, 1], scrollYRange);
  const mRot = useTransform(scrollProgress, [0, 0.5, 1], scrollRotRange);

  return (
    <motion.div
      ref={cardRef}
      style={
        isMobile
          ? { y: mY, rotate: mRot }
          : { x: sX, y: sY, rotate: sRot, perspective: 900 }
      }
      className={
        isMobile
          ? 'shrink-0 w-[72vw] max-w-[260px] snap-center relative'
          : `relative z-10 hover:z-40 ${gridClass}`
      }
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        style={isMobile ? undefined : { rotateX: springRX, rotateY: springRY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, scale: 0.9, y: 28 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        whileHover={{ rotate: -restRotate * 0.7, scale: 1.05, y: -12 }}
        whileTap={{ scale: 0.97, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="photo-slot relative p-2.5 bg-white rounded-[22px] border border-ink/12 shadow-[0_22px_50px_rgba(14,14,16,0.12)] hover:shadow-[0_34px_72px_rgba(14,14,16,0.22)] hover:border-cobalt/55 transition-shadow duration-300 group cursor-pointer"
      >
        {/* Minimal Figma corner registration squares */}
        <span className="bbox-handle -top-1 -left-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="bbox-handle -top-1 -right-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="bbox-handle -bottom-1 -left-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="bbox-handle -bottom-1 -right-1 transition-transform duration-300 group-hover:scale-125" />

        <div className="relative aspect-square rounded-[14px] overflow-hidden bg-paper-soft">
          {children}

          {/* Floating stamp: always visible on mobile, subtle reveal on desktop */}
          <motion.div
            initial={false}
            animate={
              isMobile
                ? { opacity: 1, y: 0, scale: 1 }
                : {
                    opacity: hovered ? 1 : 0.92,
                    y: hovered ? 0 : 2,
                    scale: hovered ? 1.02 : 0.98,
                  }
            }
            transition={{ type: 'spring', stiffness: 340, damping: 24 }}
            className="pointer-events-none absolute top-3 left-3 z-20"
          >
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] shadow-lg ${accentClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
              {stamp}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function StickyDeckCard({ sq, index, total, stackProgress }) {
  const isLast = index === total - 1;
  const stepStart = Math.max(0, (index - 0.8) / total);
  const stepMid = Math.min(0.92, (index + 0.35) / total);
  const stepEnd = Math.min(0.99, Math.max(stepMid + 0.04, (index + 1.15) / total));

  const restTilts = [-2.2, 2.0, -1.6, 1.8, -1.2];
  const enterTilts = [-5.5, 5.5, -5, 5, -4];
  const topPx = 118 + index * 10;

  const cardScale = useTransform(
    stackProgress,
    isLast ? [stepStart, stepMid, 1] : [stepStart, stepMid, stepEnd, 1],
    isLast ? [0.97, 1, 1] : [0.98, 1, 0.94, 0.9]
  );
  const cardDim = useTransform(
    stackProgress,
    isLast ? [stepStart, 1] : [stepMid, stepEnd, 1],
    isLast ? [0, 0] : [0, 0.08, 0.16]
  );
  const cardRotate = useTransform(
    stackProgress,
    [stepStart, stepMid, 1],
    [enterTilts[index % enterTilts.length], restTilts[index % restTilts.length], restTilts[index % restTilts.length] * 0.6]
  );

  return (
    <div
      style={{ top: `${topPx}px`, zIndex: 10 + index }}
      className={`sticky ${index === 0 ? '' : 'mt-20'} mx-auto w-full max-w-[316px] px-1`}
    >
      <motion.div
        style={{ scale: cardScale, rotate: cardRotate, transformOrigin: 'top center' }}
        whileTap={{ scale: 0.97, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="photo-slot relative p-2.5 bg-white rounded-[22px] border border-ink/12 shadow-[0_24px_54px_rgba(14,14,16,0.16)] group cursor-pointer will-change-transform"
      >
        <span className="bbox-handle -top-1 -left-1" />
        <span className="bbox-handle -top-1 -right-1" />
        <span className="bbox-handle -bottom-1 -left-1" />
        <span className="bbox-handle -bottom-1 -right-1" />

        <div className="relative aspect-square rounded-[14px] overflow-hidden bg-paper-soft">
          {sq.content}

          <div className="pointer-events-none absolute top-3 left-3 z-20">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] shadow-lg ${sq.accentClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
              {sq.stamp}
            </span>
          </div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: cardDim }}
            className="pointer-events-none absolute inset-0 bg-ink z-10"
          />
        </div>
      </motion.div>
    </div>
  );
}

function UploadBtn({ onClick, title }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={title}
      className="photo-upload-btn absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt z-20 cursor-pointer"
    >
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    </button>
  );
}

export default function PassionDeckSection({
  homePhoto1,
  homePhoto2,
  homePhoto3,
  homePhoto5,
  onUploadRequest,
}) {
  const sectionRef = useRef(null);
  const mobileDeckRef = useRef(null);
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  const { scrollYProgress: rawProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const scrollProgress = useSpring(rawProgress, {
    stiffness: 115,
    damping: 24,
    restDelta: 0.001,
  });

  const { scrollYProgress: rawStackProgress } = useScroll({
    target: mobileDeckRef,
    offset: ['start 28%', 'end 72%'],
  });
  const stackProgress = useSpring(rawStackProgress, {
    stiffness: 145,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(rawStackProgress, 'change', (v) => {
    const next = Math.min(4, Math.max(0, Math.floor(v * 5)));
    setActiveCardIdx((prev) => (prev === next ? prev : next));
  });

  const ghostX = useTransform(scrollProgress, [0, 1], ['8%', '-22%']);
  const progressBar = useTransform(scrollProgress, [0.15, 0.85], [0, 1]);
  const mobileBarScale = useTransform(stackProgress, [0, 1], [0.16, 1]);

  const handleImgFallback = (fallbackUrl) => (e) => {
    const img = e.currentTarget;
    if (fallbackUrl && !img.dataset.fallbackTried) {
      img.dataset.fallbackTried = '1';
      img.src = fallbackUrl;
    } else {
      img.style.opacity = '0.15';
    }
  };

  const squares = [
    {
      key: 'sq1',
      stamp: '01 · The Spark',
      accentClass: 'bg-ink text-[#D4FF3F]',
      restRotate: -4.2,
      scrollXRange: [24, 0, -16],
      scrollYRange: [32, 0, -24],
      scrollRotRange: [-8, -4.2, -6.5],
      gridClass: 'md:col-span-2',
      content: (
        <>
          <img
            id="home-photo-1"
            src={homePhoto1}
            alt={JOURNEY_PHOTOS.spark.alt}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            onError={handleImgFallback(JOURNEY_PHOTOS.spark.fallback)}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent">
            <p className="font-sans font-bold text-sm text-white leading-tight">
              Where the Idea Began
            </p>
            <p className="text-[11px] text-white/75 mt-0.5 leading-snug">
              Ambition, late talks &amp; turning student skills into opportunity.
            </p>
          </div>
          <UploadBtn onClick={() => onUploadRequest('home-photo-1')} title="Upload photo" />
        </>
      ),
    },
    {
      key: 'sq2',
      stamp: '02 · How It Started',
      accentClass: 'bg-vermilion text-white',
      restRotate: 2.0,
      scrollXRange: [0, 0, 0],
      scrollYRange: [44, -10, -34],
      scrollRotRange: [5.5, 2.0, -1.8],
      gridClass: 'md:col-span-2',
      content: (
        <div className="relative w-full h-full bg-ink text-paper p-5 pt-12 flex flex-col justify-between overflow-hidden">
          {homePhoto2 && (
            <img
              id="home-photo-2"
              src={homePhoto2}
              alt="AARNA origin highlight"
              className="absolute inset-0 w-full h-full object-cover z-10 group-hover:scale-108 transition-transform duration-700"
            />
          )}
          <div className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-vermilion/20 blur-2xl pointer-events-none" />
          <div className="space-y-2.5 my-auto relative z-[1]">
            <p className="font-hand text-xl text-[#D4FF3F] leading-none">
              feb 2025 &middot; vbit hyderabad
            </p>
            <h3 className="font-serif italic text-[26px] lg:text-[28px] leading-[1.03] text-paper">
              CSBS &times; MBA began a movement.
            </h3>
            <p className="text-[11.5px] lg:text-[12px] text-paper/75 leading-relaxed">
              Started by founding members <strong className="text-paper">S. Neeraj</strong> &amp;{' '}
              <strong className="text-paper">T. Aditya</strong> under faculty mentor{' '}
              <strong className="text-paper">Mrs. K. Keerthana</strong> to turn student passions into profits.
            </p>
          </div>

          <div className="relative z-[1] flex items-center justify-between pt-3 border-t border-white/12 text-[9px] font-bold uppercase tracking-[0.14em]">
            <span className="text-ochre">Founded 2025</span>
            <span className="text-paper/55">CSBS &middot; MBA</span>
          </div>
          <UploadBtn onClick={() => onUploadRequest('home-photo-2')} title="Upload origin photo" />
        </div>
      ),
    },
    {
      key: 'sq3',
      stamp: '03 · Pure Craft',
      accentClass: 'bg-cobalt text-white',
      restRotate: 4.0,
      scrollXRange: [-24, 0, 16],
      scrollYRange: [36, 4, -22],
      scrollRotRange: [8, 4.0, 6.5],
      gridClass: 'md:col-span-2',
      content: (
        <>
          <img
            id="home-photo-3"
            src={homePhoto3}
            alt={JOURNEY_PHOTOS.craft.alt}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            onError={handleImgFallback(JOURNEY_PHOTOS.craft.fallback)}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent">
            <p className="font-sans font-bold text-sm text-white leading-tight">
              Building Beyond Classrooms
            </p>
            <p className="text-[11px] text-white/75 mt-0.5 leading-snug">
              Design, code, media &amp; marketing collaborating as one studio.
            </p>
          </div>
          <UploadBtn onClick={() => onUploadRequest('home-photo-3')} title="Upload photo" />
        </>
      ),
    },
    {
      key: 'sq4',
      stamp: '04 · Four Pillars',
      accentClass: 'bg-white text-cobalt',
      restRotate: -2.4,
      scrollXRange: [18, 0, -12],
      scrollYRange: [28, -4, -20],
      scrollRotRange: [-5.5, -2.4, -0.8],
      gridClass: 'md:col-start-2 md:col-span-2',
      content: (
        <div className="relative w-full h-full bg-cobalt text-white p-5 pt-12 flex flex-col justify-between overflow-hidden">
          <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="space-y-2 my-auto relative z-[1]">
            <p className="font-hand text-xl text-[#D4FF3F] leading-none">
              what drives every sprint
            </p>
            <ul className="space-y-2 text-[11.5px] lg:text-[12px] leading-snug">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#D4FF3F] shrink-0" />
                <span><strong>Empower Students:</strong> Turn talents into profitable ventures.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#D4FF3F] shrink-0" />
                <span><strong>Enhance Skills:</strong> Sharpen tech &amp; creative craft.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#D4FF3F] shrink-0" />
                <span><strong>Build Connections:</strong> Network with real clients &amp; pros.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#D4FF3F] shrink-0" />
                <span><strong>Success Stories:</strong> Portfolios that open doors.</span>
              </li>
            </ul>
          </div>
          <div className="relative z-[1] flex items-center justify-between pt-3 border-t border-white/20 text-[9px] font-bold uppercase tracking-[0.14em] text-white/80">
            <span>AARNA Objectives</span>
            <span>VBIT</span>
          </div>
        </div>
      ),
    },
    {
      key: 'sq5',
      stamp: '05 · Today & Next',
      accentClass: 'bg-emerald text-white',
      restRotate: 2.8,
      scrollXRange: [-18, 0, 12],
      scrollYRange: [34, 2, -26],
      scrollRotRange: [6, 2.8, 0.8],
      gridClass: 'md:col-span-2',
      content: (
        <>
          <img
            id="home-photo-5"
            src={homePhoto5}
            alt={JOURNEY_PHOTOS.today.alt}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            onError={handleImgFallback(JOURNEY_PHOTOS.today.fallback)}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent">
            <p className="font-sans font-bold text-sm text-white leading-tight">
              AARNA 2026&ndash;2027 Crew
            </p>
            <p className="text-[11px] text-white/75 mt-0.5 leading-snug">
              Bigger ideas, founder backing &amp; real work shipped on campus.
            </p>
          </div>
          <UploadBtn onClick={() => onUploadRequest('home-photo-5')} title="Upload photo" />
        </>
      ),
    },
  ];

  return (
    <div ref={sectionRef} className="relative py-8 sm:py-14 overflow-x-clip">
      {/* Giant ghosted kinetic background typography drifting smoothly on scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden z-0"
      >
        <motion.p
          style={{ x: ghostX }}
          className="font-sans font-extrabold uppercase text-[clamp(4.4rem,13vw,10.5rem)] tracking-[-0.06em] leading-none whitespace-nowrap text-ink/[0.045]"
        >
          JOURNEY &bull; ORIGIN &bull; PASSION &bull; IMPACT &bull; JOURNEY &bull;
        </motion.p>
      </div>

      {/* Header row */}
      <InkReveal className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
        <div>
          <p className="font-hand text-2xl text-cobalt leading-none mb-1.5">
            03 / how it all started
          </p>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.045em] leading-[0.96] text-ink">
            The AARNA{' '}
            <span className="font-serif italic font-normal text-[1.12em]">
              Journey.
            </span>
          </h2>
        </div>

        <div className="max-w-xs sm:text-right">
          <p className="font-hand text-xl text-vermilion leading-none mb-1.5">
            from a campus spark to real impact
          </p>
          <div className="flex items-center sm:justify-end gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted tabular-nums">
            <span>2025 Spark</span>
            <span className="relative w-20 h-[2px] bg-ink/12 rounded-full overflow-hidden">
              <motion.span
                style={{ scaleX: progressBar }}
                className="block h-full w-full bg-cobalt origin-left"
              />
            </span>
            <span>Today</span>
          </div>
        </div>
      </InkReveal>

      {/* Desktop: Balanced 3 + 2 Tilted Scroll-Responsive 3D Card Deck */}
      <div className="hidden md:grid md:grid-cols-6 gap-7 lg:gap-9 items-center py-6 relative z-10">
        {squares.map((sq) => (
          <SquareCard
            key={sq.key}
            restRotate={sq.restRotate}
            scrollProgress={scrollProgress}
            scrollXRange={sq.scrollXRange}
            scrollYRange={sq.scrollYRange}
            scrollRotRange={sq.scrollRotRange}
            stamp={sq.stamp}
            accentClass={sq.accentClass}
            gridClass={sq.gridClass}
          >
            {sq.content}
          </SquareCard>
        ))}
      </div>

      {/* Mobile: Vertical Sticky Dealt-Card Deck (5 cards) */}
      <div ref={mobileDeckRef} className="md:hidden relative z-10 pb-8">
        <div className="sticky top-[74px] z-40 flex justify-center mb-6 pointer-events-none">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-paper/92 backdrop-blur-md border border-ink/10 shadow-[0_8px_22px_rgba(14,14,16,0.08)]">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink tabular-nums">
              0{activeCardIdx + 1} <span className="text-ink/35">/ 05</span>
            </span>
            <span className="h-3 w-px bg-ink/15" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink-muted">
              <span>Spark</span>
              <span className="relative w-12 h-[2.5px] bg-ink/12 rounded-full overflow-hidden">
                <motion.span
                  style={{ scaleX: mobileBarScale }}
                  className="block h-full w-full bg-gradient-to-r from-cobalt to-vermilion origin-left"
                />
              </span>
              <span>Today</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          {squares.map((sq, idx) => (
            <StickyDeckCard
              key={`mob-deck-${sq.key}`}
              sq={sq}
              index={idx}
              total={squares.length}
              stackProgress={stackProgress}
            />
          ))}
        </div>
      </div>

      {/* Subtle handwritten determination line underneath */}
      <InkReveal className="relative z-10 mt-8 sm:mt-10 flex items-center justify-center gap-3 text-center">
        <span className="hidden sm:block h-px w-16 bg-ink/15" />
        <p className="font-hand text-2xl sm:text-[26px] text-ink/85 leading-none">
          turning passions into profits &mdash; built by students, backed by vision.
        </p>
        <span className="hidden sm:block h-px w-16 bg-ink/15" />
      </InkReveal>
    </div>
  );
}
