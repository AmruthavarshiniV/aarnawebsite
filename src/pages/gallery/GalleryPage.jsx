import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import InkReveal from '../../components/motion/InkReveal';

const GALLERY_FILTERS = [
  { id: 'All', label: 'All Moments' },
  { id: 'Studio Sprints', label: 'Studio Sprints' },
  { id: 'Design & UI', label: 'Design & UI' },
  { id: 'Production', label: 'Production' },
  { id: 'Events', label: 'Events' },
  { id: 'Behind the Scenes', label: 'Behind the Scenes' },
];

/* Subtle scroll-linked zoom tile — works smoothly on both phone & desktop */
function ScrollZoomTile({ item, aspectClass, onOpen }) {
  const tileRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: tileRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring-damped slow zoom as the user scrolls past the photo
  const rawScale = useTransform(scrollYProgress, [0, 0.55, 1], [1.0, 1.09, 1.17]);
  const scale = useSpring(rawScale, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const rawY = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  return (
    <motion.button
      ref={tileRef}
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative block w-full ${aspectClass} rounded-2xl overflow-hidden bg-[#141418] border border-white/[0.08] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ochre`}
      aria-label={`View ${item.title}`}
    >
      <motion.img
        src={item.img}
        alt={item.title}
        loading="lazy"
        style={{ scale, y: rawY }}
        className="w-full h-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-active:opacity-100 group-active:translate-y-0 transition-all duration-300 pointer-events-none">
        <div className="min-w-0">
          <p className="font-sans font-semibold text-xs text-white truncate leading-tight">
            {item.title}
          </p>
          <p className="text-[10px] text-white/70 truncate">{item.cat}</p>
        </div>
      </div>
    </motion.button>
  );
}

/* Split items cleanly across N columns while preserving original index */
function splitIntoColumns(items, colCount) {
  const cols = Array.from({ length: colCount }, () => []);
  items.forEach((item, i) => {
    cols[i % colCount].push(item);
  });
  return cols;
}

const ASPECT_CYCLE = [
  'aspect-[4/4]',
  'aspect-[4/5]',
  'aspect-[5/4]',
  'aspect-[4/5]',
  'aspect-[4/4]',
];

export default function GalleryPage({
  galleryItems,
  onAddGalleryPhotoRequest,
  onOpenLightbox,
  onNavigate,
}) {
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('All');

  const indexedItems = useMemo(
    () => galleryItems.map((item, idx) => ({ ...item, origIdx: idx })),
    [galleryItems]
  );

  const filtered = useMemo(
    () =>
      indexedItems.filter(
        (item) => activeGalleryFilter === 'All' || item.cat === activeGalleryFilter
      ),
    [indexedItems, activeGalleryFilter]
  );

  // Split filmstrip rows evenly (handles community uploads gracefully too)
  const mid = Math.ceil(indexedItems.length / 2);
  const row1Base = indexedItems.slice(0, mid);
  const row2Base = indexedItems.slice(mid).length > 0 ? indexedItems.slice(mid) : row1Base;

  // Columns for responsive staggered grid (2 mobile, 3 tablet, 5 desktop — matching reference!)
  const desktopCols = useMemo(() => splitIntoColumns(filtered, 5), [filtered]);
  const mobileCols = useMemo(() => splitIntoColumns(filtered, 2), [filtered]);

  const renderStripItem = (item, keySuffix) => (
    <button
      key={`${item.title}-${item.origIdx}-${keySuffix}`}
      type="button"
      onClick={() => onOpenLightbox(item.origIdx)}
      className="shrink-0 w-[62vw] sm:w-64 lg:w-72 aspect-[16/10] rounded-2xl overflow-hidden border border-white/12 bg-[#141418] relative group cursor-pointer active:scale-[0.98] transition-transform"
    >
      <img
        src={item.img}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-ink/75 backdrop-blur-sm text-[10px] font-semibold text-paper max-w-[85%] truncate">
        {item.title}
      </span>
    </button>
  );

  return (
    <section id="page-gallery" className="page-view-enter">
      {/* Upper White Cotton-Paper Header */}
      <div className="grid-paper pt-24 md:pt-32 pb-10 sm:pb-12 overflow-x-clip relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="font-hand text-xl sm:text-2xl text-cobalt leading-none mb-2">
            05 / visual archive
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h1 className="font-sans font-extrabold uppercase text-[clamp(2.5rem,10vw,5.4rem)] leading-[0.9] tracking-[-0.045em] text-ink">
              Captured in
              <br />
              <span className="relative inline-block px-3 sm:px-4 py-0.5 border-[1.5px] border-cobalt bg-cobalt/[0.035] mt-2 font-serif italic font-normal normal-case tracking-[-0.02em] text-[1.08em]">
                <span className="bbox-handle -top-1.5 -left-1.5" />
                <span className="bbox-handle -top-1.5 -right-1.5" />
                <span className="bbox-handle -bottom-1.5 -left-1.5" />
                <span className="bbox-handle -bottom-1.5 -right-1.5" />
                Motion.
              </span>
            </h1>
            <button
              type="button"
              id="add-gallery-photo-btn"
              onClick={() => {
                setActiveGalleryFilter('All');
                onAddGalleryPhotoRequest();
              }}
              className="tactile self-start md:self-auto px-5 py-3 rounded-full bg-ink hover:bg-vermilion text-paper text-xs font-semibold flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>+ Add Photo</span>
            </button>
          </div>

          {/* Gallery Category Filters with layoutId pill */}
          <div id="gallery-filter-bar" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mt-9 pb-1">
            {GALLERY_FILTERS.map((f) => {
              const act = activeGalleryFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveGalleryFilter(f.id)}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    act
                      ? 'text-paper'
                      : 'text-ink-muted bg-paper-soft border border-ink/8 hover:text-ink'
                  }`}
                >
                  {act && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CONTINUOUS AUTONOMOUS DUAL FILMSTRIP (MOVES CONSTANTLY — NO SCROLL NEEDED!) */}
      <div className="filmstrip-lane grid-ink text-paper py-12 sm:py-16 overflow-hidden border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-5 flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper/65 inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-vermilion animate-pulse" />
            Live Dual Filmstrip
          </span>
          <span className="font-hand text-lg text-ochre leading-none">
            tap any photo to expand &#8600;
          </span>
        </div>

        {/* Row 1 — continuously glides left */}
        <div className="overflow-hidden mb-3.5 sm:mb-4">
          <div id="filmstrip-1" className="filmstrip-track-left">
            <div className="flex gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
              {row1Base.map((it) => renderStripItem(it, 'r1a'))}
            </div>
            <div className="flex gap-3.5 sm:gap-4 pr-3.5 sm:pr-4" aria-hidden="true">
              {row1Base.map((it) => renderStripItem(it, 'r1b'))}
            </div>
          </div>
        </div>

        {/* Row 2 — continuously glides right */}
        <div className="overflow-hidden">
          <div id="filmstrip-2" className="filmstrip-track-right">
            <div className="flex gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
              {row2Base.map((it) => renderStripItem(it, 'r2a'))}
            </div>
            <div className="flex gap-3.5 sm:gap-4 pr-3.5 sm:pr-4" aria-hidden="true">
              {row2Base.map((it) => renderStripItem(it, 'r2b'))}
            </div>
          </div>
        </div>
      </div>

      {/* 5-COLUMN STAGGERED DARK PHOTO WALL WITH SCROLL-DRIVEN SLOW ZOOM */}
      <div className="bg-[#070709] text-paper pt-16 sm:pt-24 pb-20 sm:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6">
          <InkReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 sm:mb-14">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ochre mb-2">
                Community Wall &bull; {String(filtered.length).padStart(2, '0')} Photos
              </p>
              <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] text-paper leading-[1.02]">
                Moments worth{' '}
                <span className="font-serif italic font-normal text-paper/90">keeping.</span>
              </h2>
            </div>
            <p className="font-hand text-xl sm:text-2xl text-paper/65 leading-none">
              scroll slowly to zoom in &#8600;
            </p>
          </InkReveal>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] py-16 text-center">
              <p className="text-sm text-paper/65">No photos in this category yet.</p>
              <button
                type="button"
                onClick={() => setActiveGalleryFilter('All')}
                className="mt-4 px-5 py-2 rounded-full bg-paper text-ink text-xs font-semibold cursor-pointer"
              >
                Show All Photos
              </button>
            </div>
          ) : (
            <>
              {/* Desktop 5-Column Staggered Wall (exact visual rhythm of reference) */}
              <div
                id="gallery-masonry-desktop"
                className="hidden lg:grid lg:grid-cols-5 gap-4 items-start"
              >
                {desktopCols.map((colItems, colIdx) => {
                  const isOffset = colIdx === 1 || colIdx === 3;
                  return (
                    <div
                      key={`dcol-${colIdx}`}
                      className={`flex flex-col gap-4 ${isOffset ? 'mt-16' : ''}`}
                    >
                      {colItems.map((item, rowIdx) => (
                        <ScrollZoomTile
                          key={`${item.title}-${item.origIdx}-d`}
                          item={item}
                          aspectClass={ASPECT_CYCLE[(colIdx + rowIdx) % ASPECT_CYCLE.length]}
                          onOpen={() => onOpenLightbox(item.origIdx)}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>

              {/* Mobile / Tablet 2-Column Staggered Wall (smooth touch scroll zoom!) */}
              <div
                id="gallery-masonry-mobile"
                className="grid grid-cols-2 gap-3 sm:gap-4 items-start lg:hidden"
              >
                {mobileCols.map((colItems, colIdx) => (
                  <div
                    key={`mcol-${colIdx}`}
                    className={`flex flex-col gap-3 sm:gap-4 ${colIdx === 1 ? 'mt-8 sm:mt-12' : ''}`}
                  >
                    {colItems.map((item, rowIdx) => (
                      <ScrollZoomTile
                        key={`${item.title}-${item.origIdx}-m`}
                        item={item}
                        aspectClass={(colIdx + rowIdx) % 2 === 0 ? 'aspect-[4/5]' : 'aspect-square'}
                        onOpen={() => onOpenLightbox(item.origIdx)}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Clean transition to Team (Team section itself is untouched) */}
          <InkReveal className="mt-20 sm:mt-24 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper/50 mb-1">
                Next Up
              </p>
              <h3 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-paper">
                Meet the people behind these moments.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="tactile self-start sm:self-auto shrink-0 px-7 py-3.5 rounded-full bg-paper text-ink hover:bg-vermilion hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Meet the Team &rarr;
            </button>
          </InkReveal>
        </div>
      </div>
    </section>
  );
}
