import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import InkReveal from '../../components/motion/InkReveal';

const CAMPUS_INFO = {
  name: 'Vignana Bharathi Institute of Technology',
  shortName: 'VBIT · Hyderabad',
  address: 'Near HPCL, Ghatkesar, Aushapur, Hyderabad, Telangana 501301',
  coordsLabel: '17.4705° N · 78.7214° E',
  coordsRaw: '17.4705097, 78.7214435',
  directionsUrl:
    'https://www.google.com/maps/dir//Vignana+Bharathi+Institute+of+Technology,+near+HPCL,+Ghatkesar,+Aushapur,+Hyderabad,+Telangana+501301/@17.3047808,78.609444,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bcb76ea23dfa8d5:0x72d3ea7f454e19ea!2m2!1d78.7214435!2d17.4705097?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  embedUrl: 'https://maps.google.com/maps?q=17.4705097,78.7214435&z=15&output=embed',
};

export default function CampusMapSection() {
  const sectionRef = useRef(null);
  const [colorView, setColorView] = useState(false);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress: rawProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(rawProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  // Smooth architectural map frame straighten & depth lift on scroll
  const frameRotate = useTransform(smoothScroll, [0, 0.5, 1], [-3.2, 0, 1.8]);
  const frameY = useTransform(smoothScroll, [0, 1], [34, -22]);
  const frameScale = useTransform(smoothScroll, [0, 0.45, 1], [0.95, 1, 0.99]);
  const ringRotate = useTransform(smoothScroll, [0, 1], [0, 95]);

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(CAMPUS_INFO.coordsRaw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="campus-map"
      className="grid-paper-soft text-ink pt-20 sm:pt-24 pb-20 sm:pb-24 border-t border-ink/10 overflow-x-clip relative"
    >
      {/* Decorative rotating studio compass ring behind the map corner */}
      <motion.svg
        style={{ rotate: ringRotate }}
        viewBox="0 0 180 180"
        fill="none"
        className="hidden sm:block pointer-events-none select-none absolute -right-12 top-10 w-52 h-52 text-ink/[0.06]"
        aria-hidden="true"
      >
        <circle cx="90" cy="90" r="82" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="90" cy="90" r="56" stroke="currentColor" strokeWidth="1" />
        <path d="M90 0 V180 M0 90 H180" stroke="currentColor" strokeWidth="1" />
      </motion.svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left: Editorial Campus Atlas Card */}
        <InkReveal className="lg:col-span-5 text-center lg:text-left">
          <p className="font-hand text-2xl text-vermilion leading-none mb-2">
            come build with us &mdash; campus hq
          </p>
          <h2 className="font-sans font-extrabold text-[clamp(2.2rem,5.4vw,3.55rem)] leading-[0.98] tracking-[-0.045em] text-ink">
            Where ideas
            <span className="block font-serif italic font-normal text-[1.12em]">
              become real.
            </span>
          </h2>

          {/* Live pulsing coordinate pill */}
          <div className="inline-flex items-center gap-2.5 mt-5 px-3.5 py-1.5 rounded-full bg-white border border-ink/12 shadow-[0_6px_16px_rgba(14,14,16,0.04)] text-[11px] font-bold tracking-[0.1em] text-ink tabular-nums">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cobalt opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cobalt" />
            </span>
            <span>{CAMPUS_INFO.coordsLabel}</span>
          </div>

          <div className="mt-5 pt-5 border-t border-ink/10 max-w-md mx-auto lg:mx-0">
            <p className="font-sans font-bold text-base sm:text-lg text-ink tracking-[-0.02em]">
              {CAMPUS_INFO.name}
            </p>
            <p className="text-sm text-ink-muted mt-1 leading-relaxed">
              {CAMPUS_INFO.address}
            </p>
          </div>

          {/* Crisp Action Pills */}
          <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
            <motion.a
              href={CAMPUS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-ink text-white text-[13px] sm:text-sm font-semibold shadow-[0_14px_30px_rgba(14,14,16,0.16)] inline-flex items-center justify-center gap-2 whitespace-nowrap hover:bg-cobalt transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Get Directions</span>
              <span aria-hidden="true">&#8599;</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyCoords}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-white text-ink border border-ink/15 hover:border-cobalt shadow-[0_8px_22px_rgba(14,14,16,0.05)] text-[13px] sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>{copied ? 'Coordinates Copied ✓' : 'Copy Coordinates'}</span>
            </motion.button>
          </div>
        </InkReveal>

        {/* Right: Tilted Editorial Figma-Handled Google Map Frame */}
        <div className="lg:col-span-7 relative">
          <motion.div
            style={{ rotate: frameRotate, y: frameY, scale: frameScale }}
            onMouseEnter={() => setColorView(true)}
            onMouseLeave={() => setColorView(false)}
            className="relative p-2.5 sm:p-3 bg-white rounded-[26px] border border-ink/12 shadow-[0_28px_64px_rgba(14,14,16,0.14)] group will-change-transform"
          >
            {/* Signature Figma bounding-box corner handles */}
            <span className="bbox-handle -top-1 -left-1" />
            <span className="bbox-handle -top-1 -right-1" />
            <span className="bbox-handle -bottom-1 -left-1" />
            <span className="bbox-handle -bottom-1 -right-1" />

            {/* Map viewport (editorial muted monochrome -> full vivid color on hover or toggle!) */}
            <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-[18px] overflow-hidden border border-ink/10 bg-paper-soft">
              <iframe
                title="Vignana Bharathi Institute of Technology — AARNA Campus Location"
                src={CAMPUS_INFO.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className={`w-full h-full border-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  colorView
                    ? 'grayscale-0 contrast-100 brightness-100'
                    : 'grayscale-[82%] contrast-[1.06] brightness-[1.02]'
                }`}
              />

              {/* Top-left floating studio badge */}
              <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ink/88 backdrop-blur-md text-paper text-[10px] font-bold uppercase tracking-[0.14em] shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF3F]" />
                <span>VBIT &bull; AARNA HQ</span>
              </div>

              {/* Top-right style toggle pill (great for touch phones!) */}
              <button
                type="button"
                onClick={() => setColorView((prev) => !prev)}
                className="absolute top-3 right-3 z-10 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-ink/12 text-[10px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-ink hover:text-white transition-colors shadow-md cursor-pointer"
              >
                {colorView ? 'Mono View' : 'Color View'}
              </button>

              {/* Subtle bottom registration hairline bar */}
              <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/88 backdrop-blur-md border border-ink/10 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/80">
                <span>Ghatkesar &middot; Aushapur</span>
                <span className="text-cobalt">&bull;</span>
                <span>{colorView ? 'Live Color' : 'Hover for color'}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
