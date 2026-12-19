import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const STOPS = [
  { id: 'top', label: 'Start' },
  { id: 'app-preview', label: 'Features' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'screenshots', label: 'Screenshots' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'download', label: 'Download' },
  { id: 'help', label: 'Help' },
];

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: '-18% 0px -30% 0px' }
    );

    STOPS.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top scroll-linked amber bar */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          transformOrigin: '0% 50%',
          scaleX,
          background: 'linear-gradient(90deg, #38bdf8 0%, #f5b700 50%, #ff9914 100%)',
          boxShadow: '0 0 14px rgba(245, 183, 0, 0.55)',
          zIndex: 80,
          pointerEvents: 'none',
        }}
      />

      {/* Right-edge transit stop navigator (wide desktop only) */}
      <aside className="route-rail" aria-label="Page sections">
        <div className="route-rail__track">
          <motion.div
            className="route-rail__fill"
            style={{
              scaleY: useSpring(scrollYProgress, { stiffness: 160, damping: 28 }),
              transformOrigin: '50% 0%',
            }}
          />
        </div>
        {STOPS.map((stop) => {
          const isActive = activeId === stop.id;
          return (
            <a
              key={stop.id}
              href={`#${stop.id}`}
              className={`route-rail__stop ${isActive ? 'route-rail__stop--active' : ''}`}
              aria-label={`Jump to ${stop.label}`}
            >
              <span className="route-rail__label">{stop.label}</span>
              <span className="route-rail__dot">
                {isActive && (
                  <motion.span
                    layoutId="activeStopGlow"
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="route-rail__pulse"
                  />
                )}
              </span>
            </a>
          );
        })}
      </aside>
    </>
  );
}
