import { useEffect, useId, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollInkThread({
  className = '',
  strokeColor = '#1B49A8',
  pathD = 'M24 0 C 6 90, 42 180, 18 280 C 2 350, 40 430, 24 520 C 10 590, 34 650, 24 720',
  viewBox = '0 0 48 720',
  strokeWidth = 2.4,
  gradientStops = null,
  showBead = false,
  stations = null,
  progressOverride = null,
  activeColor = null,
}) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const beadRef = useRef(null);
  const beadHaloRef = useRef(null);
  const stationRefs = useRef([]);
  const uid = useId().replace(/:/g, '');
  const gradientId = `ink-thread-grad-${uid}`;

  const { scrollYProgress: internalProgress } = useScroll({
    target: containerRef,
    offset: ['start 82%', 'end 35%'],
  });
  const internalSpring = useSpring(internalProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const pathLength = progressOverride || internalSpring;

  // Position checkpoint rings along the true SVG Bezier curve once mounted
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl || !stations?.length) return;
    const total = pathEl.getTotalLength();
    stations.forEach((st, idx) => {
      const node = stationRefs.current[idx];
      if (!node) return;
      const pt = pathEl.getPointAtLength(Math.max(0, Math.min(1, st.at)) * total);
      node.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
    });
  }, [pathD, stations]);

  // Move the glowing traveling bead directly along the curve without React re-renders
  useEffect(() => {
    if (!showBead) return undefined;
    const updateBead = (latest) => {
      const pathEl = pathRef.current;
      const beadEl = beadRef.current;
      const haloEl = beadHaloRef.current;
      if (!pathEl || !beadEl || !haloEl) return;
      const clamped = Math.max(0, Math.min(1, latest));
      const total = pathEl.getTotalLength();
      const pt = pathEl.getPointAtLength(clamped * total);
      beadEl.setAttribute('cx', pt.x);
      beadEl.setAttribute('cy', pt.y);
      haloEl.setAttribute('cx', pt.x);
      haloEl.setAttribute('cy', pt.y);
    };

    updateBead(pathLength.get());
    const unsub = pathLength.on('change', updateBead);
    return () => unsub();
  }, [pathLength, showBead, pathD]);

  const strokePaint = gradientStops ? `url(#${gradientId})` : strokeColor;
  const beadFill = activeColor || strokeColor;

  return (
    <div ref={containerRef} className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg className="w-full h-full overflow-visible" viewBox={viewBox} fill="none" preserveAspectRatio="none">
        {gradientStops && (
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              {gradientStops.map((stop) => (
                <stop key={`${stop.offset}-${stop.color}`} offset={stop.offset} stopColor={stop.color} />
              ))}
            </linearGradient>
          </defs>
        )}

        {/* Whisper guide rail */}
        <path
          d={pathD}
          stroke="#0E0E10"
          strokeOpacity="0.1"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Living drawn ink thread */}
        <motion.path
          ref={pathRef}
          d={pathD}
          stroke={strokePaint}
          strokeWidth={strokeWidth + 0.4}
          strokeLinecap="round"
          style={{ pathLength }}
        />

        {/* Optional checkpoint rings snapped to the curve */}
        {stations?.map((st, idx) => (
          <g
            key={st.id}
            ref={(el) => {
              stationRefs.current[idx] = el;
            }}
          >
            <circle
              r={st.active ? 7.5 : 5}
              fill="#F3F2EE"
              stroke={st.active || st.passed ? st.color : '#0E0E10'}
              strokeOpacity={st.active || st.passed ? 1 : 0.24}
              strokeWidth={st.active ? 2.4 : 1.6}
              style={{
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <circle
              r={st.active ? 3.2 : st.passed ? 2.2 : 0}
              fill={st.color}
              style={{
                transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            />
          </g>
        ))}

        {/* Traveling glowing ink tip bead */}
        {showBead && (
          <>
            <circle
              ref={beadHaloRef}
              r="11"
              fill={beadFill}
              fillOpacity="0.18"
              style={{ transition: 'fill 0.3s ease' }}
            />
            <circle
              ref={beadRef}
              r="4.5"
              fill={beadFill}
              stroke="#FCFCFA"
              strokeWidth="2"
              style={{ transition: 'fill 0.3s ease' }}
            />
          </>
        )}
      </svg>
    </div>
  );
}
