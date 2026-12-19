import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';

export function TiltSpotlightCard({
  children,
  className = '',
  style = {},
  delay = 0,
  maxTilt = 7,
}) {
  const ref = useRef(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 220, damping: 22 });
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(245, 183, 0, 0.16), transparent 70%)`;

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);

    const cx = px / rect.width - 0.5;
    const cy = py / rect.height - 0.5;
    rotateX.set(-cy * maxTilt * 2);
    rotateY.set(cx * maxTilt * 2);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 900, height: '100%' }}
    >
      <motion.article
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`glass-card tilt-card ${className}`}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          position: 'relative',
          overflow: 'hidden',
          height: '100%',
          ...style,
        }}
        whileHover={{ borderColor: 'rgba(245, 183, 0, 0.42)' }}
      >
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: spotlight,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            height: '100%',
            transform: 'translateZ(18px)',
          }}
        >
          {children}
        </div>
      </motion.article>
    </motion.div>
  );
}

const MARQUEE_ITEMS = [
  '₹20 flat per ride date',
  'Weekly UPI settlement',
  'One volunteer pays today',
  'Zero daily cash hassle',
  '6-digit group invite codes',
  'Verified Paid receipts',
  'Undo check-in anytime',
  'Built for Android commuters',
];

export function RouteMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-wrap" aria-label="FareTurn highlights">
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="marquee-item">
            <span className="marquee-dot" aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnimatedCounter({ value, prefix = '' }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const controls = animate(prevRef.current, value, {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    prevRef.current = value;
    return () => controls.stop();
  }, [value]);

  return (
    <span className="tabular">
      {prefix}
      {display}
    </span>
  );
}
