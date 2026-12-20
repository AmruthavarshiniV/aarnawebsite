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

function SquareCard({
  children,
  restRotate,
  scrollProgress,
  scrollXRange,
  scrollYRange,
  scrollRotRange,
  stamp,
  accentClass,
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
    rX.set(-ny * 12);
    rY.set(nx * 12);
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
          : 'relative z-10 hover:z-40'
      }
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        style={isMobile ? undefined : { rotateX: springRX, rotateY: springRY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, scale: 0.88, y: 28 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        whileHover={{ rotate: -restRotate * 0.65, scale: 1.07, y: -14 }}
        whileTap={{ scale: 0.96, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="photo-slot relative p-2.5 bg-white rounded-[22px] border border-ink/12 shadow-[0_22px_50px_rgba(14,14,16,0.12)] hover:shadow-[0_34px_72px_rgba(14,14,16,0.22)] hover:border-cobalt/55 transition-shadow duration-300 group cursor-pointer"
      >
        {/* Minimal Figma corner registration squares */}
        <span className="bbox-handle -top-1 -left-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="bbox-handle -top-1 -right-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="bbox-handle -bottom-1 -left-1 transition-transform duration-300 group-hover:scale-125" />
        <span className="bbox-handle -bottom-1 -right-1 transition-transform duration-300 group-hover:scale-125" />

        {/* Pure full-bleed square canvas (NO 01/02/03 labels!) */}
        <div className="relative aspect-square rounded-[14px] overflow-hidden bg-paper-soft">
          {children}

          {/* Creative Passion Stamp: always subtly visible on touch phones, hover-revealed on desktop */}
          <motion.div
            initial={false}
            animate={
              isMobile
                ? { opacity: 1, y: 0, scale: 1 }
                : {
                    opacity: hovered ? 1 : 0,
                    y: hovered ? 0 : 12,
                    scale: hovered ? 1 : 0.92,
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

function StickyDeckCard({ sq, index, stackProgress }) {
  // Stepped sticky offsets create a physical dealt-card peek below the floating top pill
  const stickyTopClasses = ['top-[122px] z-10', 'top-[136px] z-20', 'top-[150px] z-30'];
  const restTilts = [-2.5, 2.2, -1.5];
  const enterTilts = [-6, 6.5, -5.5];

  const scaleRanges = [
    [0, 0.34, 0.68, 1],
    [0.28, 0.62, 1],
    [0.58, 0.92, 1],
  ];
  const scaleValues = [
    [1, 1, 0.94, 0.89],
    [1, 1, 0.945],
    [0.98, 1, 1],
  ];
  const dimRanges = [
    [0, 0.36, 0.68, 1],
    [0.35, 0.66, 1],
    [0, 1],
  ];
  const dimValues = [
    [0, 0, 0.12, 0.22],
    [0, 0, 0.12],
    [0, 0],
  ];
  const rotRanges = [
    [0, 0.22, 1],
    [0.18, 0.48, 1],
    [0.48, 0.8, 1],
  ];

  const cardScale = useTransform(stackProgress, scaleRanges[index], scaleValues[index]);
  const cardDim = useTransform(stackProgress, dimRanges[index], dimValues[index]);
  const cardRotate = useTransform(
    stackProgress,
    rotRanges[index],
    [enterTilts[index], restTilts[index], restTilts[index] * 0.7]
  );

  return (
    <div
      className={`sticky ${stickyTopClasses[index]} ${
        index === 0 ? '' : 'mt-24'
      } mx-auto w-full max-w-[308px] px-1`}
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

          {/* Always-visible passion stamp on mobile cards */}
          <div className="pointer-events-none absolute top-3 left-3 z-20">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] shadow-lg ${sq.accentClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
              {sq.stamp}
            </span>
          </div>

          {/* Subtle depth scrim as subsequent cards deal over this one */}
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
      className="photo-upload-btn absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt z-20"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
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

  // Dedicated scroll tracker for the mobile sticky dealt-card deck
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
    const next = v > 0.64 ? 2 : v > 0.3 ? 1 : 0;
    setActiveCardIdx((prev) => (prev === next ? prev : next));
  });

  // Ghosted giant background typography drifting horizontally for buttery scroll flow
  const ghostX = useTransform(scrollProgress, [0, 1], ['8%', '-22%']);
  const progressBar = useTransform(scrollProgress, [0.15, 0.85], [0, 1]);
  const mobileBarScale = useTransform(stackProgress, [0, 1], [0.18, 1]);

  const squares = [
    {
      key: 'sq1',
      stamp: 'Relentless',
      accentClass: 'bg-ink text-[#D4FF3F]',
      restRotate: -5.5,
      scrollXRange: [36, 0, -24],
      scrollYRange: [44, 0, -34],
      scrollRotRange: [-11, -5.5, -9],
      content: (
        <>
          <img
            id="home-photo-1"
            src={homePhoto1}
            alt="Students collaborating with focus"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            onError={(e) => {
              e.currentTarget.style.opacity = '0';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <UploadBtn onClick={() => onUploadRequest('home-photo-1')} title="Upload photo" />
        </>
      ),
    },
    {
      key: 'sq2',
      stamp: 'Pure Craft',
      accentClass: 'bg-cobalt text-white',
      restRotate: 2.5,
      scrollXRange: [0, 0, 0],
      scrollYRange: [64, -14, -52],
      scrollRotRange: [7, 2.5, -3],
      content: (
        <div className="relative w-full h-full bg-ink p-4 flex flex-col justify-between overflow-hidden">
          {homePhoto2 && (
            <img
              id="home-photo-2"
              src={homePhoto2}
              alt="Live creative build"
              className="absolute inset-0 w-full h-full object-cover z-10 group-hover:scale-110 transition-transform duration-700"
            />
          )}
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-vermilion group-hover:scale-125 transition-transform" />
              <span className="w-2.5 h-2.5 rounded-full bg-ochre group-hover:scale-125 transition-transform delay-75" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald group-hover:scale-125 transition-transform delay-150" />
            </div>
            <span className="text-[9px] font-semibold text-white/55 tracking-[0.14em]">
              AARNA_UI.fig
            </span>
          </div>

          <div className="my-auto py-3 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-24 rounded-xl bg-white/5 border border-white/10 p-3 flex flex-col justify-between group-hover:border-cobalt/60 transition-colors">
                <div className="w-9 h-1.5 rounded-full bg-cobalt" />
                <div className="space-y-1.5">
                  <div className="w-full h-1.5 rounded bg-white/20" />
                  <div className="w-2/3 h-1.5 rounded bg-white/15" />
                </div>
              </div>
              <div className="h-24 rounded-xl bg-gradient-to-br from-cobalt/65 via-indigo-900/40 to-vermilion/45 border border-white/15 p-3 flex flex-col justify-end group-hover:scale-[1.04] transition-transform">
                <span className="font-hand text-xl text-[#D4FF3F] leading-none">
                  shipped &#10003;
                </span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: progressBar }}
                className="h-full w-full bg-gradient-to-r from-cobalt via-[#D4FF3F] to-vermilion origin-left"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[9px] font-semibold">
            <span className="px-2.5 py-0.5 rounded-full bg-cobalt text-white">Design</span>
            <span className="px-2.5 py-0.5 rounded-full bg-vermilion text-white">Technical</span>
          </div>
          <UploadBtn onClick={() => onUploadRequest('home-photo-2')} title="Upload UI build" />
        </div>
      ),
    },
    {
      key: 'sq3',
      stamp: 'All In',
      accentClass: 'bg-vermilion text-white',
      restRotate: 5.5,
      scrollXRange: [-36, 0, 24],
      scrollYRange: [52, 6, -28],
      scrollRotRange: [11, 5.5, 9],
      content: (
        <>
          <img
            id="home-photo-3"
            src={homePhoto3}
            alt="Sprint planning and determination"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            onError={(e) => {
              e.currentTarget.style.opacity = '0';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          <UploadBtn onClick={() => onUploadRequest('home-photo-3')} title="Upload photo" />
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
          PASSION &bull; DETERMINATION &bull; CRAFT &bull; SHIP &bull; PASSION &bull;
        </motion.p>
      </div>

      {/* Header row with passion manifesto */}
      <InkReveal className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
        <div>
          <p className="font-hand text-2xl text-cobalt leading-none mb-1.5">
            03 / driven by obsession
          </p>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.045em] leading-[0.96] text-ink">
            Craft on the{' '}
            <span className="font-serif italic font-normal text-[1.12em]">
              Desk.
            </span>
          </h2>
        </div>

        <div className="max-w-xs sm:text-right">
          <p className="font-hand text-xl text-vermilion leading-none mb-1.5">
            late nights, real breakthroughs
          </p>
          <div className="flex items-center sm:justify-end gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted tabular-nums">
            <span>Idea</span>
            <span className="relative w-20 h-[2px] bg-ink/12 rounded-full overflow-hidden">
              <motion.span
                style={{ scaleX: progressBar }}
                className="block h-full w-full bg-cobalt origin-left"
              />
            </span>
            <span>Shipped</span>
          </div>
        </div>
      </InkReveal>

      {/* Desktop: 3 Tilted Scroll-Responsive 3D Squares */}
      <div className="hidden md:grid md:grid-cols-3 gap-7 lg:gap-10 items-center py-6 relative z-10">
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
          >
            {sq.content}
          </SquareCard>
        ))}
      </div>

      {/* Mobile: Vertical Sticky "Dealt Card Deck" (full-size squares, zero horizontal swipe!) */}
      <div ref={mobileDeckRef} className="md:hidden relative z-10 pb-8">
        {/* Compact sticky deck counter + Idea → Shipped bar */}
        <div className="sticky top-[74px] z-40 flex justify-center mb-6 pointer-events-none">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-paper/92 backdrop-blur-md border border-ink/10 shadow-[0_8px_22px_rgba(14,14,16,0.08)]">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink tabular-nums">
              0{activeCardIdx + 1} <span className="text-ink/35">/ 03</span>
            </span>
            <span className="h-3 w-px bg-ink/15" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-ink-muted">
              <span>Idea</span>
              <span className="relative w-12 h-[2.5px] bg-ink/12 rounded-full overflow-hidden">
                <motion.span
                  style={{ scaleX: mobileBarScale }}
                  className="block h-full w-full bg-gradient-to-r from-cobalt to-vermilion origin-left"
                />
              </span>
              <span>Shipped</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          {squares.map((sq, idx) => (
            <StickyDeckCard
              key={`mob-deck-${sq.key}`}
              sq={sq}
              index={idx}
              stackProgress={stackProgress}
            />
          ))}
        </div>
      </div>

      {/* Subtle handwritten determination line underneath */}
      <InkReveal className="relative z-10 mt-8 sm:mt-10 flex items-center justify-center gap-3 text-center">
        <span className="hidden sm:block h-px w-16 bg-ink/15" />
        <p className="font-hand text-2xl sm:text-[26px] text-ink/85 leading-none">
          no shortcuts &mdash; just curiosity, grit &amp; work we&rsquo;re proud to sign.
        </p>
        <span className="hidden sm:block h-px w-16 bg-ink/15" />
      </InkReveal>
    </div>
  );
}
