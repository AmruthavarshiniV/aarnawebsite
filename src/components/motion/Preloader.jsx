import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const WORD_CYCLE = ['SPARK', 'CRAFT', 'BUILD', 'SHIP'];
const LETTERS = ['A', 'A', 'R', 'N', 'A'];

export default function Preloader({ onRevealStart, onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);

  // Plays on EVERY initial load & browser refresh (no sessionStorage skip)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalMs = prefersReduced ? 220 : 1480;
    const start = performance.now();
    let rafId = 0;
    let finishTimer = 0;
    let lastWord = -1;

    document.body.style.overflow = 'hidden';

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / totalMs, 1);
      // Smooth ease-out-quart progression for refined editorial counter feel
      const eased = 1 - Math.pow(1 - ratio, 3.2);
      setProgress(Math.round(eased * 100));

      const nextWord = Math.min(
        WORD_CYCLE.length - 1,
        Math.floor(ratio * WORD_CYCLE.length)
      );
      if (nextWord !== lastWord) {
        lastWord = nextWord;
        setWordIdx(nextWord);
      }

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(() => {
          document.body.style.overflow = '';
          onRevealStart?.();
          setVisible(false);
          window.setTimeout(() => onComplete?.(), prefersReduced ? 80 : 650);
        }, prefersReduced ? 40 : 150);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(finishTimer);
      document.body.style.overflow = '';
    };
  }, [onRevealStart, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aarna-curtain-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.72 } }}
          className="fixed inset-0 z-[220] pointer-events-auto overflow-hidden select-none"
          aria-label="Loading AARNA Studio"
        >
          {/* Trailing Electric Lime Energy Seam (sweeps just beneath main curtain!) */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{
              y: '-102%',
              transition: { duration: 0.74, delay: 0.08, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute inset-0 bg-[#D4FF3F]"
            aria-hidden="true"
          />

          {/* Main Obsidian Ink Studio Curtain */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{
              y: '-102%',
              transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] },
            }}
            className="relative w-full h-full bg-[#0E0E10] text-[#FCFCFA] flex flex-col justify-between p-6 sm:p-10"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(252,252,250,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(252,252,250,0.04) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          >
            {/* Top Registration Row */}
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
              <div className="flex items-center gap-2.5">
                <motion.span
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-2 h-2 rounded-full bg-[#D4FF3F]"
                />
                <span>AARNA &bull; VBIT</span>
              </div>

              {/* Cycling studio verb ticker */}
              <div className="h-4 overflow-hidden flex items-center justify-end min-w-[72px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={WORD_CYCLE[wordIdx]}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[#D4FF3F]"
                  >
                    {WORD_CYCLE[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Corner Studio Crosshairs */}
            <span className="hidden sm:block absolute top-1/2 left-6 -translate-y-1/2 text-xs text-white/25">+</span>
            <span className="hidden sm:block absolute top-1/2 right-6 -translate-y-1/2 text-xs text-white/25">+</span>

            {/* Centerpiece: Letter-by-letter masked spring rise + Lime Highlighter Slash */}
            <motion.div
              exit={{ y: -42, opacity: 0, transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] } }}
              className="flex flex-col items-center justify-center my-auto"
            >
              {/* Animated curved ink flourish */}
              <svg
                viewBox="0 0 260 28"
                className="w-36 sm:w-48 h-7 mb-2 text-white/60"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M8 20 C 66 2, 134 24, 250 8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>

              {/* Massive Kinetic Wordmark with Highlighter Slash */}
              <div className="relative inline-flex items-baseline">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute -left-3 -right-3 bottom-[0.12em] h-[0.22em] rounded-full bg-[#D4FF3F]/90 origin-left -rotate-[1deg]"
                />

                <div className="relative z-10 flex items-baseline overflow-hidden pb-1">
                  {LETTERS.map((ch, idx) => (
                    <motion.span
                      key={`${ch}-${idx}`}
                      initial={{ y: '118%', rotate: idx % 2 === 0 ? -8 : 8, opacity: 0 }}
                      animate={{ y: '0%', rotate: 0, opacity: 1 }}
                      transition={{
                        delay: 0.08 + idx * 0.075,
                        type: 'spring',
                        stiffness: 290,
                        damping: 22,
                      }}
                      className="font-sans font-extrabold text-[clamp(3.6rem,16vw,8.8rem)] leading-[0.9] tracking-[-0.06em] text-[#FCFCFA] inline-block"
                    >
                      {ch}
                    </motion.span>
                  ))}
                  <motion.span
                    initial={{ scale: 0, y: -28 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ delay: 0.56, type: 'spring', stiffness: 460, damping: 16 }}
                    className="font-sans font-extrabold text-[clamp(3.6rem,16vw,8.8rem)] leading-[0.9] text-[#E03E2D] inline-block"
                  >
                    .
                  </motion.span>
                </div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-hand text-2xl sm:text-3xl text-white/78 mt-3 leading-none"
              >
                turning passion into profits
              </motion.p>
            </motion.div>

            {/* Bottom Progress Rail + Editorial Giant Counter */}
            <div className="flex items-end justify-between gap-6">
              <div className="w-full max-w-xs">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2">
                  <span>08 Active Wings</span>
                  <span>Ready</span>
                </div>
                <div className="h-[2px] w-full bg-white/14 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4FF3F] origin-left will-change-transform"
                    style={{ transform: `scaleX(${progress / 100})` }}
                  />
                </div>
              </div>

              <div className="flex items-baseline gap-1 shrink-0 leading-none">
                <span className="font-serif italic text-[clamp(3rem,10vw,5.6rem)] text-white/90 tabular-nums leading-[0.82]">
                  {String(progress).padStart(2, '0')}
                </span>
                <span className="text-xs font-bold text-[#D4FF3F] mb-1">%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
