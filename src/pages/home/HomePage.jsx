import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { wingsData } from '../../data/aarnaData';
import AutoImageSlider from './AutoImageSlider';
import CampusMapSection from './CampusMapSection';
import HowWeWorkSection from './HowWeWorkSection';
import PassionDeckSection from './PassionDeckSection';
import SocialCircleSection from './SocialCircleSection';
import InkReveal from '../../components/motion/InkReveal';

const HERO_CARDS_LEFT = [
  {
    id: 'hero-card-1',
    note: 'first build sprint. still proud!',
    wingId: 'core',
    wingLabel: 'Core Team',
    defaultImg:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=640&q=80',
    aspect: 'aspect-[4/5]',
    restRotate: -6,
    burstFrom: { x: 320, y: 175, rotate: -18, scale: 0.28 },
    scrollTo: { x: -58, y: -135, rotate: -9 },
    posClass: 'top-2 left-2 xl:left-6 w-[148px] lg:w-[160px] xl:w-[196px]',
    noteClass: 'top-6 left-[176px] xl:left-[236px]',
    arrowFlip: false,
    delay: 0.22,
  },
  {
    id: 'hero-card-2',
    note: 'Friday coworking with the crew',
    wingId: 'design',
    wingLabel: 'Design Team',
    defaultImg:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=640&q=80',
    aspect: 'aspect-[4/3]',
    restRotate: 4,
    burstFrom: { x: 280, y: 18, rotate: 16, scale: 0.24 },
    scrollTo: { x: -42, y: -88, rotate: 7 },
    posClass: 'top-[36%] left-8 xl:left-20 w-[140px] lg:w-[152px] xl:w-[184px]',
    noteClass: 'top-[60%] left-[128px] xl:left-[208px]',
    arrowFlip: false,
    delay: 0.3,
  },
  {
    id: 'hero-card-3',
    note: 'came with an idea, left with a film',
    wingId: 'production',
    wingLabel: 'Production Team',
    defaultImg:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=640&q=80',
    aspect: 'aspect-[4/3]',
    restRotate: -3.5,
    burstFrom: { x: 310, y: -165, rotate: -15, scale: 0.28 },
    scrollTo: { x: -64, y: -48, rotate: -8 },
    posClass: 'bottom-6 left-2 xl:left-8 w-[148px] lg:w-[160px] xl:w-[194px]',
    noteClass: 'bottom-10 left-[174px] xl:left-[228px]',
    arrowFlip: true,
    delay: 0.38,
  },
];

const HERO_CARDS_RIGHT = [
  {
    id: 'hero-card-4',
    note: 'you, next Saturday?',
    wingId: 'events',
    wingLabel: 'Events',
    isRoute: true,
    defaultImg:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=640&q=80',
    aspect: 'aspect-[4/3]',
    restRotate: 6,
    burstFrom: { x: -320, y: 175, rotate: 18, scale: 0.28 },
    scrollTo: { x: 58, y: -135, rotate: 9 },
    posClass: 'top-2 right-2 xl:right-6 w-[150px] lg:w-[164px] xl:w-[200px]',
    noteClass: 'top-5 right-[180px] xl:right-[236px] text-right',
    arrowFlip: false,
    delay: 0.25,
  },
  {
    id: 'hero-card-5',
    note: 'creating on our own terms',
    wingId: 'smp',
    wingLabel: 'SMP Team',
    defaultImg:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=640&q=80',
    aspect: 'aspect-[4/4]',
    restRotate: -3.5,
    burstFrom: { x: -280, y: 18, rotate: -16, scale: 0.24 },
    scrollTo: { x: 42, y: -88, rotate: -7 },
    posClass: 'top-[35%] right-7 xl:right-16 w-[134px] lg:w-[146px] xl:w-[174px]',
    noteClass: 'top-[54%] right-[162px] xl:right-[218px] text-right',
    arrowFlip: false,
    delay: 0.33,
  },
  {
    id: 'hero-card-6',
    note: 'came for the sprint, stayed for the people',
    wingId: 'gallery',
    wingLabel: 'Gallery',
    isRoute: true,
    defaultImg:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=640&q=80',
    aspect: 'aspect-[4/5]',
    restRotate: 3.5,
    burstFrom: { x: -310, y: -165, rotate: 15, scale: 0.28 },
    scrollTo: { x: 64, y: -48, rotate: 8 },
    posClass: 'bottom-4 right-2 xl:right-8 w-[144px] lg:w-[156px] xl:w-[184px]',
    noteClass: 'bottom-10 right-[168px] xl:right-[218px] text-right',
    arrowFlip: true,
    delay: 0.41,
  },
];

const SHOWCASE_WALL = [
  {
    title: 'Creator Summit Keynote',
    tag: 'Events',
    wingId: 'core',
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Late-Night UI Critique',
    tag: 'Design',
    wingId: 'design',
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Film & Stage Crew',
    tag: 'Production',
    wingId: 'production',
    src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=640&q=80',
  },
  {
    title: 'Web Build Jam',
    tag: 'Technical',
    wingId: 'technical',
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=640&q=80',
  },
];

function DoodleSparkle({ className = '', delay = 0 }) {
  return (
    <motion.svg
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      animate={{ scale: [0.88, 1.08, 0.88], rotate: [-4, 6, -4], opacity: [0.65, 1, 0.65] }}
      transition={{ duration: 4.2, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M14 2 L16.2 11.8 L26 14 L16.2 16.2 L14 26 L11.8 16.2 L2 14 L11.8 11.8 Z"
        stroke="#0E0E10"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function CurvedNote({ note, side = 'left', flip = false, scrollProgress, introReady = true, className = '' }) {
  const noteOpacity = useTransform(scrollProgress, [0, 0.36], [1, 0]);
  const noteY = useTransform(scrollProgress, [0, 0.4], [0, -26]);
  return (
    <motion.div
      style={{ opacity: noteOpacity, y: noteY }}
      className={`pointer-events-none select-none z-10 ${className}`}
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 12 }}
        animate={introReady ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
        transition={{ delay: 0.72, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`flex items-center gap-1.5 ${side === 'right' ? 'flex-row-reverse' : 'flex-row'
          }`}
      >
        <svg
          viewBox="0 0 38 24"
          fill="none"
          className={`w-7 h-5 shrink-0 text-ink/75 ${side === 'right' ? 'scale-x-[-1]' : ''} ${flip ? 'scale-y-[-1]' : ''
            }`}
        >
          <path
            d="M35 6 C 24 18, 14 19, 4 11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M9 9 L 3.5 11 L 6 17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-hand text-[19px] leading-[1.08] text-ink/90 max-w-[132px]">
          {note}
        </span>
      </motion.div>
    </motion.div>
  );
}

/* Desktop card with 3 independent layers:
   1. Outer: scroll-linked radial drift & rotation
   2. Middle: burst-out-from-behind-the-quote refresh spring
   3. Inner: hover/tap straighten & lift */
function BurstCollageCard({ card, src, onUpload, onOpen, scrollProgress, cursorX, cursorY, introReady = true }) {
  const sX = useTransform(scrollProgress, [0, 1], [0, card.scrollTo.x]);
  const sY = useTransform(scrollProgress, [0, 1], [0, card.scrollTo.y]);
  const sRot = useTransform(scrollProgress, [0, 1], [0, card.scrollTo.rotate]);

  return (
    <motion.div
      style={{ x: sX, y: sY, rotate: sRot }}
      className={`pointer-events-auto absolute z-10 hover:z-40 ${card.posClass}`}
    >
      <motion.div style={{ x: cursorX, y: cursorY }}>
        <motion.div
          initial={{
            opacity: 0,
            x: card.burstFrom.x,
            y: card.burstFrom.y,
            scale: card.burstFrom.scale,
            rotate: card.burstFrom.rotate,
          }}
          animate={
            introReady
              ? {
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotate: card.restRotate,
                }
              : {
                  opacity: 0,
                  x: card.burstFrom.x,
                  y: card.burstFrom.y,
                  scale: card.burstFrom.scale,
                  rotate: card.burstFrom.rotate,
                }
          }
          transition={{
            opacity: { duration: 0.24, delay: card.delay, ease: 'easeOut' },
            x: { type: 'spring', stiffness: 155, damping: 17, mass: 0.9, delay: card.delay },
            y: { type: 'spring', stiffness: 155, damping: 17, mass: 0.9, delay: card.delay },
            scale: { type: 'spring', stiffness: 190, damping: 17, mass: 0.85, delay: card.delay },
            rotate: { type: 'spring', stiffness: 165, damping: 16, delay: card.delay },
          }}
        >
          <motion.div
            whileHover={{ rotate: -card.restRotate, scale: 1.08, y: -8 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            className="photo-slot group relative rounded-[18px] bg-white p-1.5 shadow-[0_18px_40px_rgba(14,14,16,0.13)] border border-ink/8 cursor-pointer"
            onClick={onOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen();
              }
            }}
            aria-label={`Open ${card.wingLabel}`}
          >
            <div className={`relative ${card.aspect} rounded-[12px] overflow-hidden bg-paper-soft`}>
              <img
                id={card.id}
                src={src}
                alt={card.note}
                draggable={false}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.style.opacity = '0';
                }}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onUpload(card.id);
                }}
                title={`Upload photo for ${card.wingLabel}`}
                className="photo-upload-btn absolute bottom-2 right-2 w-7 h-7 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt z-20"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function CollagePolaroid({ card, src, onUpload, onOpen, index = 0, introReady = true, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.38, y: 40, rotate: index % 2 === 0 ? -12 : 12 }}
      animate={
        introReady
          ? { opacity: 1, scale: 1, y: 0, rotate: card.restRotate }
          : { opacity: 0, scale: 0.38, y: 40, rotate: index % 2 === 0 ? -12 : 12 }
      }
      whileTap={{ scale: 0.95, rotate: 0 }}
      transition={{
        opacity: { duration: 0.32, delay: 0.16 + index * 0.06 },
        scale: { type: 'spring', stiffness: 200, damping: 18, delay: 0.16 + index * 0.06 },
        y: { type: 'spring', stiffness: 180, damping: 18, delay: 0.16 + index * 0.06 },
        rotate: { type: 'spring', stiffness: 180, damping: 17, delay: 0.16 + index * 0.06 },
      }}
      className={`photo-slot group relative rounded-[18px] bg-white p-1.5 shadow-[0_18px_40px_rgba(14,14,16,0.12)] border border-ink/8 cursor-pointer ${className}`}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open ${card.wingLabel}`}
    >
      <div className={`relative ${card.aspect} rounded-[12px] overflow-hidden bg-paper-soft`}>
        <img
          id={card.id}
          src={src}
          alt={card.note}
          draggable={false}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onUpload(card.id);
          }}
          title={`Upload photo for ${card.wingLabel}`}
          className="photo-upload-btn absolute bottom-2 right-2 w-7 h-7 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt z-20"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

const ARCHIVE_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    alt: 'Studio Sprint',
    chip: '01 · Sprints',
  },
  {
    src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80',
    alt: 'Design Critique',
    chip: 'Design',
  },
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80',
    alt: 'Collaboration',
    chip: 'Crew',
  },
  {
    src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80',
    alt: 'Production',
    chip: 'Production',
  },
];

function ArchiveShutterCard({ item, onNavigate, tiltFrom = 0, className = '' }) {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const cardScale = useTransform(scrollYProgress, [0, 0.38, 1], [0.93, 1, 1]);
  const cardRotate = useTransform(scrollYProgress, [0, 0.44, 1], [tiltFrom, 0, -tiltFrom * 0.3]);

  return (
    <motion.a
      ref={frameRef}
      href="#gallery"
      onClick={(e) => {
        e.preventDefault();
        onNavigate('gallery');
      }}
      style={{ scale: cardScale, rotate: cardRotate }}
      whileTap={{ scale: 0.965 }}
      className={`group relative block rounded-[22px] overflow-hidden border border-ink/10 bg-paper-soft shadow-[0_18px_38px_rgba(14,14,16,0.09)] ${className}`}
    >
      <motion.img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        style={{ y: imgY }}
        className="w-full h-full object-cover scale-[1.24] will-change-transform"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
      <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ink/75 backdrop-blur-md text-[9px] font-bold uppercase tracking-[0.14em] text-[#D4FF3F] border border-white/10">
        {item.chip}
      </span>
      <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
        <span className="font-sans font-bold text-sm text-white leading-tight drop-shadow">
          {item.alt}
        </span>
        <span className="w-6 h-6 rounded-full bg-white/90 text-ink flex items-center justify-center text-[11px] font-bold shrink-0">
          &#8599;
        </span>
      </div>
    </motion.a>
  );
}

function MarqueeStrip({ marqueeRef }) {
  return (
    <div className="mt-12 sm:mt-14 mb-16 sm:mb-20 w-[108%] -ml-[4%] -rotate-[1.5deg] bg-ink text-paper py-3.5 border-y border-white/10 shadow-xl overflow-hidden">
      <div
        id="hero-marquee"
        ref={marqueeRef}
        className="marquee-track text-xs sm:text-sm tracking-[0.2em] uppercase font-bold"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
            <span>Turning Passion Into Profits</span>
            <span className="text-vermilion">&#10022;</span>
            <span className="font-serif italic normal-case tracking-normal text-base sm:text-lg text-paper/90">
              Build Fast
            </span>
            <span className="text-cobalt">&#10022;</span>
            <span>Create Together</span>
            <span className="text-ochre">&#10022;</span>
            <span className="font-serif italic normal-case tracking-normal text-base sm:text-lg text-paper/90">
              Ship Real Work
            </span>
            <span className="text-vermilion">&#10022;</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage({
  introReady = true,
  photoOverrides,
  onUploadRequest,
  onNavigate,
  onOpenApply,
  onJumpToTeamWing,
  marqueeRef,
  spawnSparks,
}) {
  const [blushState, setBlushState] = useState('idle'); // 'idle' | 'blushing' | 'calmed'

  const heroStageRef = useRef(null);

  // Smooth spring-damped scroll progress for choreographed hero motion
  const { scrollYProgress: rawHeroScroll } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });
  const heroScroll = useSpring(rawHeroScroll, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  // Layered quote, subtitle, highlighter & CTA scroll transforms
  const headlineY = useTransform(heroScroll, [0, 1], [0, 90]);
  const headlineScale = useTransform(heroScroll, [0, 0.9], [1, 0.91]);
  const headlineOpacity = useTransform(heroScroll, [0, 0.72], [1, 0.2]);
  const highlightX = useTransform(heroScroll, [0, 1], [0, -24]);
  const ctaY = useTransform(heroScroll, [0, 1], [0, 56]);
  const ctaOpacity = useTransform(heroScroll, [0, 0.65], [1, 0.12]);
  const pillY = useTransform(heroScroll, [0, 1], [0, 42]);
  const pillOpacity = useTransform(heroScroll, [0, 0.55], [1, 0]);
  const keepCueOpacity = useTransform(heroScroll, [0, 0.2], [1, 0]);
  const mobileColLeftY = useTransform(heroScroll, [0, 1], [0, -24]);
  const mobileColRightY = useTransform(heroScroll, [0, 1], [0, 26]);

  // Subtle cursor parallax layered only on desktop fine pointers
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springPX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const springPY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const negSpringPX = useTransform(springPX, (v) => -v);
  const negSpringPY = useTransform(springPY, (v) => -v);

  const handleHeroPointerMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = heroStageRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(((e.clientX - rect.left) / rect.width - 0.5) * 14);
    pointerY.set(((e.clientY - rect.top) / rect.height - 0.5) * 10);
  };

  const handleHeroPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleCardAction = (card) => {
    if (card.isRoute) {
      onNavigate(card.wingId);
    } else {
      onJumpToTeamWing(card.wingId);
    }
  };

  const handleBlushClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);
    setBlushState('calmed');
    window.setTimeout(() => {
      onNavigate('events');
      setBlushState('idle');
    }, 680);
  };

  const scrollToShowcase = () => {
    document.getElementById('home-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  const homePhoto1 =
    photoOverrides['home-photo-1'] ||
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80';
  const homePhoto2 = photoOverrides['home-photo-2'] || '';
  const homePhoto3 =
    photoOverrides['home-photo-3'] ||
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80';

  const mobileLeftCards = [HERO_CARDS_LEFT[0], HERO_CARDS_RIGHT[0], HERO_CARDS_LEFT[2]];
  const mobileRightCards = [HERO_CARDS_LEFT[1], HERO_CARDS_RIGHT[1], HERO_CARDS_RIGHT[2]];

  return (
    <section id="page-home" className="page-view-enter">
      {/* =========================================================
          ACT 1 — MATCHED COLLAGE HERO (White Cotton-Paper + Tilted Photos + Highlighter Sweep)
          ========================================================= */}
      <div
        ref={heroStageRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="grid-paper relative pt-22 sm:pt-26 pb-8 lg:min-h-[calc(100svh-8px)] flex flex-col justify-between overflow-x-clip"
      >
        <div className="max-w-[1440px] w-full min-w-0 mx-auto px-4 sm:px-6 relative flex-1 flex flex-col justify-center lg:min-h-[600px] xl:min-h-[650px]">
          {/* DESKTOP 6 TILTED POLAROID CARDS — start BEHIND quote (z-10), burst outward on refresh, pop to front on hover (z-40)! */}
          <div className="hidden lg:block pointer-events-none">
            {HERO_CARDS_LEFT.map((card) => (
              <div key={card.id}>
                <BurstCollageCard
                  card={card}
                  src={photoOverrides[card.id] || card.defaultImg}
                  onUpload={onUploadRequest}
                  onOpen={() => handleCardAction(card)}
                  scrollProgress={heroScroll}
                  cursorX={springPX}
                  cursorY={springPY}
                  introReady={introReady}
                />
                <CurvedNote
                  note={card.note}
                  side="left"
                  flip={card.arrowFlip}
                  scrollProgress={heroScroll}
                  introReady={introReady}
                  className={`hidden xl:flex absolute ${card.noteClass}`}
                />
              </div>
            ))}
            <DoodleSparkle className="hidden xl:block w-7 h-7 absolute top-[62%] left-4 opacity-80 z-10" delay={0.6} />

            {HERO_CARDS_RIGHT.map((card) => (
              <div key={card.id}>
                <BurstCollageCard
                  card={card}
                  src={photoOverrides[card.id] || card.defaultImg}
                  onUpload={onUploadRequest}
                  onOpen={() => handleCardAction(card)}
                  scrollProgress={heroScroll}
                  cursorX={negSpringPX}
                  cursorY={negSpringPY}
                  introReady={introReady}
                />
                <CurvedNote
                  note={card.note}
                  side="right"
                  flip={card.arrowFlip}
                  scrollProgress={heroScroll}
                  introReady={introReady}
                  className={`hidden xl:flex absolute ${card.noteClass}`}
                />
              </div>
            ))}
            <DoodleSparkle className="hidden xl:block w-7 h-7 absolute top-[72%] right-3 opacity-80 z-10" delay={1.2} />
          </div>

          {/* CENTERED EDITORIAL QUOTE STACK (sits at z-20 so cards literally burst out from BEHIND the quote!) */}
          <div className="relative z-20 w-full min-w-0 max-w-[560px] xl:max-w-[660px] mx-auto text-center pt-3 pb-4 lg:py-8">
            {/* Eyebrow Pill */}
            <motion.div
              style={{ y: pillY, opacity: pillOpacity }}
              className="inline-block max-w-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={introReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.94 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 max-w-full px-3 sm:px-4 py-1.5 rounded-full bg-white/95 border border-ink/10 shadow-[0_6px_18px_rgba(14,14,16,0.05)] text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.09em] sm:tracking-[0.14em] text-ink whitespace-nowrap mb-5 sm:mb-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0" />
                <span className="sm:hidden">AARNA &bull; Passion into Profits</span>
                <span className="hidden sm:inline">AARNA Club &bull; Turning Passion into Profits</span>
              </motion.div>
            </motion.div>

            {/* Centered Quote Headline + Animated Lime Highlighter Brush Sweep */}
            <motion.div
              style={{ y: headlineY, scale: headlineScale, opacity: headlineOpacity }}
              className="origin-center"
            >
              <motion.h1
                initial={{ opacity: 0, y: 18, scale: 0.95 }}
                animate={introReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.95 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative font-sans font-extrabold text-[clamp(1.52rem,6.6vw,2.65rem)] sm:text-[clamp(1.68rem,7.2vw,4rem)] leading-[1.09] sm:leading-[1.06] tracking-[-0.04em] sm:tracking-[-0.045em] text-ink"
              >
                <DoodleSparkle className="hidden sm:block w-6 h-6 absolute -top-5 left-2 opacity-80" delay={0.2} />
                <svg
                  viewBox="0 0 28 24"
                  fill="none"
                  className="hidden sm:block w-6 h-5 absolute -top-5 right-3 text-ink/80 pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <path d="M5 19 L 11 5 M13 20 L 20 8 M17 21 L 25 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>

                {/* Mobile-balanced 4-line pyramid (zero orphan wraps on 320px–430px phones) */}
                <span className="sm:hidden block">&ldquo;Why build someone</span>
                <span className="sm:hidden block">else&rsquo;s dream when</span>
                <span className="sm:hidden block">you can turn your</span>

                {/* Exact desktop 3-line quote (preserved 100%) */}
                <span className="hidden sm:block">&ldquo;Why build someone else&rsquo;s dream</span>
                <span className="hidden sm:block">when you can turn your</span>

                <span className="relative inline-block whitespace-nowrap mt-1 sm:mt-0.5 px-1.5 sm:px-1">
                  {/* Animated Highlighter Brush Swoosh (stays centered cleanly on mobile!) */}
                  <motion.span
                    aria-hidden="true"
                    style={{ x: highlightX }}
                    initial={{ scaleX: 0 }}
                    animate={introReady ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.78, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none hidden sm:block absolute -left-2 -right-2 bottom-[0.04em] h-[0.38em] origin-left rounded-[999px] bg-[#D4FF3F] -rotate-[0.7deg] shadow-[0_2px_0_rgba(14,14,16,0.04)]"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={introReady ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.78, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none sm:hidden absolute -left-1 -right-1 bottom-[0.04em] h-[0.4em] origin-left rounded-[999px] bg-[#D4FF3F] -rotate-[0.6deg]"
                  />
                  <span className="relative z-10">passion into profits?&rdquo;</span>
                </span>
              </motion.h1>

              {/* Clean Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base text-ink-muted mt-5 sm:mt-6 max-w-md mx-auto leading-relaxed"
              >
                Discover creative freedom across eight student-led wings. Find people who get you.
              </motion.p>
            </motion.div>

            {/* 3 Crisp Pill CTA Buttons (glide on scroll at their own depth!) */}
            <motion.div style={{ y: ctaY, opacity: ctaOpacity }}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.52, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  onClick={() => onNavigate('portfolios')}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-ink text-white text-[13px] sm:text-sm font-semibold shadow-[0_14px_30px_rgba(14,14,16,0.18)] inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore portfolios</span>
                  <span aria-hidden="true">&#8599;</span>
                </motion.button>

                <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                    onClick={(e) => {
                      spawnSparks(e.clientX, e.clientY);
                      onOpenApply();
                    }}
                    className="flex-1 min-w-0 sm:flex-none px-3.5 sm:px-6 py-3.5 rounded-full bg-white text-ink border border-ink/12 shadow-[0_8px_22px_rgba(14,14,16,0.06)] hover:border-ink/35 text-[12.5px] sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>Join the club</span>
                    <span aria-hidden="true">&#8599;</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                    onClick={() => onNavigate('team')}
                    className="flex-1 min-w-0 sm:flex-none px-3.5 sm:px-6 py-3.5 rounded-full bg-white text-ink border border-ink/12 shadow-[0_8px_22px_rgba(14,14,16,0.06)] hover:border-ink/35 text-[12.5px] sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>Meet the team</span>
                    <span aria-hidden="true">&#8599;</span>
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>

            {/* Mobile Contained 2-Column Staggered Mini-Collage (counter-parallax, zero horizontal overflow!) */}
            <div className="lg:hidden mt-10 w-full max-w-[440px] mx-auto">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted mb-4 px-0.5">
                <span>Inside AARNA</span>
                <span>Tap any moment</span>
              </div>
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 items-start">
                <motion.div
                  style={{ y: mobileColLeftY }}
                  className="flex flex-col gap-5 min-w-0 will-change-transform"
                >
                  {mobileLeftCards.map((card, i) => (
                    <div key={card.id} className="flex flex-col items-center gap-2 min-w-0">
                      <CollagePolaroid
                        card={{ ...card, restRotate: i % 2 === 0 ? -2.2 : 1.6 }}
                        src={photoOverrides[card.id] || card.defaultImg}
                        onUpload={onUploadRequest}
                        onOpen={() => handleCardAction(card)}
                        index={i * 2}
                        introReady={introReady}
                        className="w-full"
                      />
                      <p className="font-hand text-[17px] text-ink/90 leading-[1.08] text-center px-1">
                        {card.note}
                      </p>
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  style={{ y: mobileColRightY }}
                  className="flex flex-col gap-5 mt-6 min-w-0 will-change-transform"
                >
                  {mobileRightCards.map((card, i) => (
                    <div key={card.id} className="flex flex-col items-center gap-2 min-w-0">
                      <CollagePolaroid
                        card={{ ...card, restRotate: i % 2 === 0 ? 2.1 : -1.8 }}
                        src={photoOverrides[card.id] || card.defaultImg}
                        onUpload={onUploadRequest}
                        onOpen={() => handleCardAction(card)}
                        index={i * 2 + 1}
                        introReady={introReady}
                        className="w-full"
                      />
                      <p className="font-hand text-[17px] text-ink/90 leading-[1.08] text-center px-1">
                        {card.note}
                      </p>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Centered "Keep exploring ↓" Scroll Cue (fades smoothly on scroll!) */}
        <motion.div style={{ opacity: keepCueOpacity }} className="relative z-20 mx-auto mt-6 lg:mt-2">
          <motion.button
            type="button"
            onClick={scrollToShowcase}
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            <span>Keep exploring</span>
            <span aria-hidden="true">&darr;</span>
          </motion.button>
        </motion.div>
      </div>

      {/* =========================================================
          DARK PHOTO-WALL SHOWCASE + AUTO SLIDER (rises smoothly beneath hero like the video!)
          ========================================================= */}
      <div
        id="home-showcase"
        className="grid-ink text-paper pt-12 sm:pt-16 pb-16 sm:pb-20 rounded-t-[30px] sm:rounded-t-[40px] -mt-3 relative z-20 overflow-x-clip shadow-[0_-20px_50px_rgba(14,14,16,0.14)]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* 4-Column Dark Studio Wall (video scroll transition!) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-14 sm:mb-16">
            {SHOWCASE_WALL.map((item, idx) => (
              <InkReveal key={item.title} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => onJumpToTeamWing(item.wingId)}
                  className="group relative w-full aspect-[4/3] sm:aspect-[5/4] rounded-2xl overflow-hidden border border-white/10 bg-black cursor-pointer text-left"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                    <span className="text-[10.5px] sm:text-[11px] font-semibold text-white leading-tight truncate">{item.title}</span>
                    <span className="hidden sm:inline text-[9px] font-bold uppercase tracking-[0.14em] text-[#D4FF3F] shrink-0">
                      {item.tag}
                    </span>
                  </div>
                </button>
              </InkReveal>
            ))}
          </div>

          {/* Existing Auto-Sliding Image Showcase */}
          <div className="rounded-[28px] bg-paper text-ink p-4 sm:p-6 shadow-2xl">
            <AutoImageSlider
              onNavigate={onNavigate}
              onJumpToTeamWing={onJumpToTeamWing}
            />
          </div>
        </div>
      </div>

      {/* =========================================================
          ACT 2 — THE NARRATIVE SHIFT (Living Ink Thread + Scroll-Reactive Typography + 3-Stage Morph)
          ========================================================= */}
      <HowWeWorkSection />

      {/* =========================================================
          ACT 3 — INTERACTIVE STUDIO PLAYGROUND (Paper White)
          ========================================================= */}
      <div className="grid-paper pt-20 sm:pt-24 pb-16 overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <PassionDeckSection
            homePhoto1={homePhoto1}
            homePhoto2={homePhoto2}
            homePhoto3={homePhoto3}
            onUploadRequest={onUploadRequest}
          />

          {/* Playful "Experiences, together." blushing button */}
          <InkReveal className="mt-16 sm:mt-20 py-12 sm:py-14 px-5 sm:px-8 rounded-[28px] bg-paper-soft border border-ink/9 text-center">
            <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
              Experiences,{' '}
              <span className="font-serif italic font-normal text-[1.08em]">
                together.
              </span>
            </h2>
            <p className="max-w-lg mx-auto text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
              From Friday build sprints to live showcase nights, there&apos;s always something happening at AARNA.
            </p>

            <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-5">
              <button
                type="button"
                id="blush-exp-btn"
                onTouchStart={() => setBlushState('blushing')}
                onClick={handleBlushClick}
                className={`blush-btn ${blushState === 'blushing' ? 'blushing' : ''} ${blushState === 'calmed' ? 'calmed' : ''
                  } px-8 py-3.5 rounded-full bg-ink text-paper font-semibold text-sm sm:text-base shadow-lg cursor-pointer`}
              >
                Explore Events &rarr;
              </button>

              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
                <svg
                  className="w-9 h-9 md:w-14 md:h-9 text-ink/75 rotate-90 md:rotate-0 shrink-0"
                  viewBox="0 0 64 36"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M58 26 C 44 10, 24 8, 8 15" />
                  <path d="M16 9 L 6 15 L 15 22" />
                </svg>
                <p id="blush-note" className="font-hand text-xl sm:text-2xl text-ink leading-snug max-w-[230px] md:text-left">
                  {blushState === 'calmed'
                    ? 'Phew, much better! Opening Events...'
                    : 'Your presence is making this button blush — tap to calm it.'}
                </p>
              </div>
            </div>
          </InkReveal>
        </div>

        {/* Diagonal Scroll-Velocity Marquee */}
        <MarqueeStrip marqueeRef={marqueeRef} />

        {/* Gallery Teaser Strip */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <p className="font-hand text-xl text-cobalt leading-none mb-1">visual culture</p>
              <h2 className="font-sans font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Inside the Archive
              </h2>
            </div>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gallery');
              }}
              className="text-xs font-bold uppercase tracking-[0.14em] text-cobalt hover:text-vermilion transition-colors"
            >
              Explore Full Gallery &rarr;
            </a>
          </div>
          {/* Mobile: Scroll-Driven Asymmetric Vertical Shutter Stream */}
          <div className="md:hidden space-y-4">
            <ArchiveShutterCard
              item={ARCHIVE_ITEMS[0]}
              onNavigate={onNavigate}
              tiltFrom={-1.8}
              className="aspect-[16/11] w-full"
            />
            <div className="grid grid-cols-12 gap-3.5 items-start">
              <ArchiveShutterCard
                item={ARCHIVE_ITEMS[1]}
                onNavigate={onNavigate}
                tiltFrom={-2.4}
                className="col-span-7 aspect-[4/5]"
              />
              <ArchiveShutterCard
                item={ARCHIVE_ITEMS[2]}
                onNavigate={onNavigate}
                tiltFrom={2.8}
                className="col-span-5 aspect-[3/4] mt-8"
              />
            </div>
            <ArchiveShutterCard
              item={ARCHIVE_ITEMS[3]}
              onNavigate={onNavigate}
              tiltFrom={1.6}
              className="aspect-[16/10] w-full"
            />
          </div>

          {/* Desktop/Tablet: Preserved Horizontal Gallery Teaser Strip */}
          <div className="hidden md:flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
            {ARCHIVE_ITEMS.map((item) => (
              <a
                key={item.alt}
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('gallery');
                }}
                className="tactile shrink-0 w-60 sm:w-72 aspect-[4/3] rounded-2xl overflow-hidden border border-ink/10 snap-start group"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================
          ACT 4 — THE CLIMAX (Dramatic Obsidian Ink Contrast Band)
          ========================================================= */}
      <div className="grid-ink text-paper pt-20 sm:pt-28 pb-20 sm:pb-24 relative overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <InkReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ochre mb-2">
                04 // Eight Active Portfolios
              </p>
              <h2 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] leading-[0.95] text-paper">
                One Club.{' '}
                <span className="font-serif italic font-normal text-[1.08em]">
                  Eight Wings.
                </span>
              </h2>
            </div>
            <p className="text-sm text-ink-dark-muted max-w-xs leading-relaxed">
              Tap any wing to jump straight to its Lead &amp; Co-Lead roster on the Team page.
            </p>
          </InkReveal>

          <div
            id="home-wings-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12 rounded-2xl overflow-hidden"
          >
            {wingsData.map((w, idx) => (
              <InkReveal key={w.id} delay={idx * 0.035}>
                <button
                  type="button"
                  onClick={() => onJumpToTeamWing(w.id)}
                  className="w-full h-full p-6 text-left border-r border-b border-white/12 bg-white/[0.02] hover:bg-white/[0.07] active:bg-white/[0.09] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.16em] tabular-nums text-vermilion mb-6">
                    <span>{w.num}</span>
                    <span className="text-paper/50 group-hover:text-paper group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                      &#8599;
                    </span>
                  </div>
                  <h3 className="font-sans font-bold text-lg tracking-[-0.02em] text-paper">
                    {w.name}
                  </h3>
                  <p className="text-xs text-ink-dark-muted mt-1">
                    {w.lead.name} &amp; {w.coLead.name}
                  </p>
                </button>
              </InkReveal>
            ))}
          </div>
        </div>
      </div>
      {/* Instagram & LinkedIn Showcase */}
      <SocialCircleSection
        photoOverrides={photoOverrides}
        onUploadRequest={onUploadRequest}
      />

      {/* Creative VBIT Campus Google Map — right before the AARNA. footer wordmark */}
      <CampusMapSection />
    </section>
  );
}
