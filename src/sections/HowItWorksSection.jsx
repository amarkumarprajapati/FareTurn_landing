import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import StepScreenPreview from '../components/StepScreenPreview.jsx';
import { STEPS } from '../config.js';

export default function HowItWorksSection() {
  const runwayRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      const vp = viewportRef.current;
      const tr = trackRef.current;
      if (!vp || !tr) return;
      const diff = Math.max(0, tr.scrollWidth - vp.clientWidth);
      setMaxShift(diff);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smooth, 'change', (v) => {
    const idx = Math.min(STEPS.length - 1, Math.max(0, Math.round(v * (STEPS.length - 1))));
    setActiveIdx(idx);
  });

  // Exact pixel scroll distance so step 01 starts flush and step 05 ends flush with zero overshoot
  const trackX = useTransform(smooth, (v) => -v * maxShift);

  const jumpTo = (idx) => {
    const el = runwayRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(STEPS.length - 1, idx));
    const total = el.offsetHeight - window.innerHeight;
    const frac = clamped / (STEPS.length - 1);
    const top = el.getBoundingClientRect().top + window.scrollY + total * frac;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section
      id="how-it-works"
      ref={runwayRef}
      aria-label="How FareTurn works"
      className="reel-runway"
    >
      <div className="reel-sticky">
        <div className="container reel-header">
          <div>
            <span className="eyebrow-subtle" style={{ marginBottom: 8 }}>
              How it works
            </span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}>
              Five stops. Zero confusion.
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="mono tabular" style={{ fontSize: 12.5, color: '#94a3b8', marginRight: 4 }}>
              0{activeIdx + 1} / 0{STEPS.length}
            </span>
            <button
              type="button"
              className="reel-arrow"
              onClick={() => jumpTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous step"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              className="reel-arrow"
              onClick={() => jumpTo(activeIdx + 1)}
              disabled={activeIdx === STEPS.length - 1}
              aria-label="Next step"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Horizontal scroll-scrubbed reel */}
        <div className="reel-viewport" ref={viewportRef}>
          <motion.div className="reel-track" ref={trackRef} style={{ x: trackX }}>
            {STEPS.map((step, i) => {
              const isActive = i === activeIdx;
              return (
                <motion.div
                  key={step.id}
                  onClick={() => jumpTo(i)}
                  className={`reel-card ${isActive ? 'reel-card--active' : ''}`}
                  animate={{
                    scale: isActive ? 1 : 0.94,
                    opacity: isActive ? 1 : 0.56,
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    borderColor: isActive ? `${step.accent}66` : 'rgba(255,255,255,0.08)',
                    boxShadow: isActive ? `0 34px 80px -26px ${step.accent}33` : 'none',
                  }}
                >
                  <StepScreenPreview step={step} />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Minimal bottom horizontal progress line */}
        <div className="container reel-footer">
          <div className="reel-dots" role="tablist" aria-label="Step stops">
            {STEPS.map((step, i) => {
              const isActive = i === activeIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => jumpTo(i)}
                  className={`reel-dot-btn ${isActive ? 'reel-dot-btn--active' : ''}`}
                >
                  <span
                    className="mono"
                    style={{
                      color: isActive ? step.accent : '#64748b',
                      fontWeight: 700,
                      fontSize: 11,
                    }}
                  >
                    0{step.num}
                  </span>
                  <span className="reel-dot-label">{step.title}</span>
                </button>
              );
            })}
          </div>
          <div className="reel-progress-track" aria-hidden="true">
            <motion.div
              className="reel-progress-fill"
              style={{ scaleX: smooth, background: STEPS[activeIdx].accent }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
