import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import InkReveal from '../../components/motion/InkReveal';

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/aarna.vbit/',
  linkedin: 'https://www.linkedin.com/company/aarna-vbit/',
};

const IG_POSTS = [
  {
    id: 'ig-post-1',
    handle: 'aarna.vbit',
    sub: 'Original audio',
    likes: '424',
    comments: '38',
    caption: 'Building real creative careers at VBIT across 8 wings.',
    restRotate: -5,
    scrollRangeY: [54, -22],
    scrollRotate: [-3, 1.5],
    desktopPos: 'lg:bottom-0 lg:left-0 lg:w-[205px] xl:w-[225px]',
    variant: 'crew',
    defaultImg:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=640&q=80',
  },
  {
    id: 'ig-post-2',
    handle: 'aarna.vbit',
    sub: 'Hyderabad',
    likes: '232',
    comments: '16',
    caption: 'Freelance 101 — skills, sprints & real campus projects.',
    restRotate: -2,
    scrollRangeY: [76, -48],
    scrollRotate: [-2, 1],
    desktopPos: 'lg:bottom-10 lg:left-[18%] xl:left-[19%] lg:w-[205px] xl:w-[225px]',
    variant: 'cream',
    defaultImg: '',
  },
  {
    id: 'ig-post-3',
    handle: 'aarna.vbit',
    sub: 'Hyderabad',
    likes: '424',
    comments: '204',
    caption: "Join us for this week's sprint — something special ahead.",
    restRotate: 2.5,
    scrollRangeY: [98, -74],
    scrollRotate: [2, -1],
    desktopPos: 'lg:bottom-24 lg:left-[39%] xl:left-[41%] lg:w-[205px] xl:w-[225px]',
    variant: 'blush',
    defaultImg: '',
  },
  {
    id: 'ig-post-4',
    handle: 'aarna.vbit',
    sub: 'Creator Studio',
    likes: '259',
    comments: '24',
    caption: "It's time to turn your passion into profits.",
    restRotate: 4.5,
    scrollRangeY: [122, -98],
    scrollRotate: [3, -1.5],
    desktopPos: 'lg:top-0 lg:right-0 lg:w-[205px] xl:w-[225px]',
    variant: 'arena',
    defaultImg:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=640&q=80',
  },
];

function PostArtwork({ post, overrideSrc }) {
  if (overrideSrc) {
    return (
      <img
        id={post.id}
        src={overrideSrc}
        alt={post.caption}
        className="w-full h-full object-cover"
      />
    );
  }

  if (post.variant === 'crew') {
    return (
      <div className="relative w-full h-full bg-[#141418] text-white overflow-hidden">
        <img
          id={post.id}
          src={post.defaultImg}
          alt={post.caption}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-72 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/35 to-black/75" />
        <div className="relative z-10 p-2.5 sm:p-3.5 text-center flex flex-col justify-between h-full">
          <div>
            <p className="text-[7px] sm:text-[8px] font-bold uppercase tracking-[0.16em] text-white/80">
              aarna.vbit
            </p>
            <p className="font-sans font-extrabold uppercase text-[12px] sm:text-[15px] leading-[1.04] tracking-[-0.03em] mt-1">
              Turning Passion
              <br />
              Into Profits
            </p>
            <span className="inline-block mt-1.5 px-1.5 sm:px-2 py-0.5 rounded bg-[#D4FF3F] text-ink text-[6.5px] sm:text-[7px] font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.14em]">
              Creative Club
            </span>
          </div>
          <p className="font-hand text-sm sm:text-base text-white/90 leading-none">
            8 wings &middot; 1 studio
          </p>
        </div>
      </div>
    );
  }

  if (post.variant === 'cream') {
    return (
      <div
        id={post.id}
        className="w-full h-full bg-[#FBF2CC] text-ink p-2.5 sm:p-3.5 flex flex-col justify-between text-center"
      >
        <div>
          <p className="text-[7px] sm:text-[8px] font-bold tracking-[0.06em] text-ink/70">aarna.vbit</p>
          <p className="font-sans font-extrabold uppercase text-[12.5px] sm:text-[16px] leading-[1.02] tracking-[-0.03em] mt-1.5 sm:mt-2">
            What all can
            <br />
            you earn?
          </p>
          <p className="font-serif italic text-[12.5px] sm:text-[15px] text-ink/85 mt-0.5 sm:mt-1">Freelance 101</p>
        </div>
        <div className="my-1.5 sm:my-2 flex items-center justify-center gap-1.5 sm:gap-2">
          <span className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-cobalt text-white text-[9px] sm:text-[10px] font-bold -rotate-6 shadow-sm">
            Design
          </span>
          <span className="px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-ink text-[#D4FF3F] text-[9px] sm:text-[10px] font-bold rotate-6 shadow-sm">
            Tech
          </span>
        </div>
        <div>
          <p className="font-hand text-[17px] sm:text-xl font-bold text-ink leading-none">
            in Aarna Club !
          </p>
          <div className="flex items-center justify-between text-[6.5px] sm:text-[7px] font-semibold text-ink/60 mt-2 sm:mt-2.5">
            <span>#CampusStudio</span>
            <span>Swipe &raquo;</span>
          </div>
        </div>
      </div>
    );
  }

  if (post.variant === 'blush') {
    return (
      <div
        id={post.id}
        className="relative w-full h-full bg-gradient-to-b from-[#FAF5F6] via-[#F5E1E5] to-[#EFCCD3] text-ink p-2.5 sm:p-3.5 flex flex-col items-center justify-between text-center overflow-hidden"
      >
        <div className="relative z-10">
          <p className="text-[7px] sm:text-[8px] font-bold text-ink/70">aarna.vbit</p>
          <p className="font-serif italic text-[15px] sm:text-xl text-vermilion leading-none mt-1.5 sm:mt-2">
            What&rsquo;s Happening
          </p>
          <p className="font-sans font-extrabold uppercase text-[14px] sm:text-[19px] tracking-[-0.04em] leading-none mt-0.5 text-ink">
            THIS WEEK
          </p>
        </div>
        <svg viewBox="0 0 120 96" className="w-16 h-13 sm:w-24 sm:h-20 relative z-10 group-hover:scale-110 transition-transform duration-500" aria-hidden="true">
          <path
            d="M60 84 C 60 84, 14 58, 14 31 C 14 16, 26 7, 39 7 C 49 7, 56 13, 60 21 C 64 13, 71 7, 81 7 C 94 7, 106 16, 106 31 C 106 58, 60 84, 60 84 Z"
            fill="#E03E2D"
          />
          <path
            d="M36 22 C 30 24, 27 30, 28 36"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <p className="text-[6.5px] sm:text-[8px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-ink/65 relative z-10">
          Sprints &bull; Jams &bull; Showcases
        </p>
      </div>
    );
  }

  // arena
  return (
    <div className="relative w-full h-full bg-[#121216] text-white overflow-hidden">
      <img
        id={post.id}
        src={post.defaultImg}
        alt={post.caption}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-55 grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/75" />
      <div className="relative z-10 p-2.5 sm:p-3.5 h-full flex flex-col justify-between text-left">
        <div>
          <span className="inline-block px-1.5 py-0.5 rounded bg-vermilion text-white text-[6.5px] sm:text-[7px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em]">
            AARNA &bull; VBIT
          </span>
          <p className="font-sans font-extrabold uppercase text-[13.5px] sm:text-[17px] leading-[0.98] tracking-[-0.03em] mt-1.5 sm:mt-2">
            Ready to
            <br />
            step into
            <br />
            the arena?
          </p>
        </div>
        <div className="flex items-center justify-between text-[7px] sm:text-[8px] font-semibold text-white/80">
          <span>Swipe &raquo;</span>
          <span className="text-[#D4FF3F]">Live soon</span>
        </div>
      </div>
    </div>
  );
}

function IgCard({ post, overrideSrc, onUpload, scrollProgress, isMobile = false, idx = 0 }) {
  const scrollY = useTransform(scrollProgress, [0, 1], post.scrollRangeY);
  const scrollRot = useTransform(scrollProgress, [0, 1], post.scrollRotate);
  const mobileTilts = [-2.2, 2, 1.8, -2];
  const mobileTilt = mobileTilts[idx] ?? 0;
  const mobileRot = useTransform(
    scrollProgress,
    [0, 0.5, 1],
    [mobileTilt * 1.45, mobileTilt, mobileTilt * 0.4]
  );

  return (
    <motion.div
      style={isMobile ? { rotate: mobileRot } : { y: scrollY, rotate: scrollRot }}
      className={
        isMobile
          ? 'w-full min-w-0'
          : `pointer-events-auto lg:absolute z-10 hover:z-40 ${post.desktopPos}`
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: isMobile ? mobileTilt * 1.3 : post.restRotate * 1.25 }}
        whileInView={{ opacity: 1, y: 0, rotate: isMobile ? 0 : post.restRotate }}
        viewport={{ once: true, amount: 0.15 }}
        whileHover={{ rotate: 0, scale: 1.06, y: -14 }}
        whileTap={{ scale: 0.96, rotate: 0, y: -4 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="photo-slot group rounded-[16px] sm:rounded-[18px] overflow-hidden bg-[#0E0E10] text-white border border-white/10 shadow-[0_22px_48px_rgba(14,14,16,0.22)] hover:shadow-[0_32px_68px_rgba(14,14,16,0.34)] transition-shadow cursor-pointer"
      >
        {/* Dark Instagram Card Header */}
        <div className="px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-2 bg-[#0E0E10]">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-tr from-[#D4FF3F] via-vermilion to-cobalt flex items-center justify-center text-[7px] sm:text-[8px] font-black text-ink shrink-0">
              A
            </span>
            <div className="min-w-0 leading-none">
              <p className="text-[8.5px] sm:text-[9px] font-bold text-white truncate">{post.handle}</p>
              <p className="text-[6.5px] sm:text-[7px] text-white/55 truncate mt-0.5">{post.sub}</p>
            </div>
          </div>
          <span className="text-white/55 text-xs leading-none" aria-hidden="true">&#8942;</span>
        </div>

        {/* Square Poster / Uploaded IG Screenshot */}
        <div className="relative aspect-[4/4.35] overflow-hidden bg-black">
          <PostArtwork post={post} overrideSrc={overrideSrc} />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUpload(post.id);
            }}
            title={`Upload Instagram post for ${post.handle}`}
            className="photo-upload-btn absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt z-20"
          >
            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </button>
        </div>

        {/* Dark Instagram Action Bar */}
        <div className="px-2 sm:px-3 py-2 sm:py-2.5 bg-[#0E0E10]">
          <div className="flex items-center justify-between text-white/85">
            <div className="flex items-center gap-2 sm:gap-2.5 text-[9px] sm:text-[10px] font-semibold">
              <span className="inline-flex items-center gap-1">
                <svg
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-vermilion fill-vermilion group-hover:scale-125 group-active:scale-135 transition-transform duration-300"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {post.likes}
              </span>
              <span className="inline-flex items-center gap-1 text-white/65">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                {post.comments}
              </span>
            </div>
            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/60" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <p className="text-[7.5px] sm:text-[8.5px] text-white/65 mt-1 sm:mt-1.5 line-clamp-1">
            <span className="font-bold text-white mr-1">{post.handle}</span>
            {post.caption}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SocialCircleSection({ photoOverrides, onUploadRequest }) {
  const sectionRef = useRef(null);
  const { scrollYProgress: rawScroll } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(rawScroll, {
    stiffness: 135,
    damping: 26,
    restDelta: 0.001,
  });

  // Opposite vertical counter-parallax between the two mobile bento columns
  const leftColY = useTransform(smoothScroll, [0, 1], [18, -14]);
  const rightColY = useTransform(smoothScroll, [0, 1], [-10, 20]);

  return (
    <section
      ref={sectionRef}
      id="social-circle"
      className="grid-paper text-ink pt-20 sm:pt-28 pb-16 sm:pb-24 overflow-x-clip relative border-t border-ink/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Copy + Social CTAs */}
        <InkReveal className="lg:col-span-5 text-center lg:text-left relative z-20">
          <p className="font-hand text-2xl text-cobalt leading-none mb-2">
            @aarna.vbit &mdash; stay connected
          </p>
          <h2 className="font-sans font-extrabold text-[clamp(2.15rem,5.4vw,3.5rem)] leading-[1.03] tracking-[-0.045em] text-ink">
            Your Creative Circle,
            <span className="block">Just a Click Away!</span>
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-4 max-w-md mx-auto lg:mx-0 leading-relaxed">
            Stay in the loop with our latest club moments, sprint highlights, and behind-the-scenes fun. Follow us on Instagram and LinkedIn to be part of the story.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
            <motion.a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-ink text-white text-[13px] sm:text-sm font-semibold shadow-[0_14px_30px_rgba(14,14,16,0.16)] inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>Follow on Instagram</span>
              <span aria-hidden="true">&#8599;</span>
            </motion.a>

            <motion.a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-ink border border-ink/15 hover:border-cobalt shadow-[0_8px_22px_rgba(14,14,16,0.06)] text-[13px] sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>Connect on LinkedIn</span>
              <span aria-hidden="true">&#8599;</span>
            </motion.a>
          </div>
        </InkReveal>

        {/* Right: 4 Cascading Scroll-Responsive Instagram Post Cards (Desktop) */}
        <div className="hidden lg:block lg:col-span-7 relative h-[430px] xl:h-[470px]">
          {IG_POSTS.map((post) => (
            <IgCard
              key={post.id}
              post={post}
              overrideSrc={photoOverrides[post.id] || ''}
              onUpload={onUploadRequest}
              scrollProgress={smoothScroll}
            />
          ))}
        </div>

        {/* Mobile/Tablet: Staggered 2×2 Vertical Bento Grid (all 4 posts visible, zero swipe!) */}
        <div className="lg:hidden w-full max-w-[460px] mx-auto pt-2 pb-6">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted mb-4 px-0.5">
            <span>Latest from @aarna.vbit</span>
            <span>4 Recent Posts</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 items-start">
            <motion.div
              style={{ y: leftColY }}
              className="flex flex-col gap-4 sm:gap-5 min-w-0 will-change-transform"
            >
              <IgCard
                post={IG_POSTS[0]}
                overrideSrc={photoOverrides[IG_POSTS[0].id] || ''}
                onUpload={onUploadRequest}
                scrollProgress={smoothScroll}
                isMobile
                idx={0}
              />
              <IgCard
                post={IG_POSTS[2]}
                overrideSrc={photoOverrides[IG_POSTS[2].id] || ''}
                onUpload={onUploadRequest}
                scrollProgress={smoothScroll}
                isMobile
                idx={2}
              />
            </motion.div>

            <motion.div
              style={{ y: rightColY }}
              className="flex flex-col gap-4 sm:gap-5 mt-6 sm:mt-8 min-w-0 will-change-transform"
            >
              <IgCard
                post={IG_POSTS[1]}
                overrideSrc={photoOverrides[IG_POSTS[1].id] || ''}
                onUpload={onUploadRequest}
                scrollProgress={smoothScroll}
                isMobile
                idx={1}
              />
              <IgCard
                post={IG_POSTS[3]}
                overrideSrc={photoOverrides[IG_POSTS[3].id] || ''}
                onUpload={onUploadRequest}
                scrollProgress={smoothScroll}
                isMobile
                idx={3}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
