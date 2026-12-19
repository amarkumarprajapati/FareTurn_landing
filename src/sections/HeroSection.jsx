import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Download, Smartphone } from 'lucide-react';
import HeroPhone from '../components/HeroPhone.jsx';
import { APP_CONFIG } from '../config.js';

export default function HeroSection({ onPlayStore }) {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroProgress = useSpring(heroScroll, { stiffness: 120, damping: 24 });

  // Keynote scroll choreography
  const textY = useTransform(heroProgress, [0, 1], [0, -44]);
  const textOpacity = useTransform(heroProgress, [0, 0.58], [1, 0]);
  const phoneRotateX = useTransform(heroProgress, [0, 0.45, 1], [10, 0, -5]);
  const phoneScale = useTransform(heroProgress, [0, 0.45, 1], [0.96, 1.02, 0.94]);
  const phoneLiftY = useTransform(heroProgress, [0, 1], [0, -28]);
  const leftFanX = useTransform(heroProgress, [0, 1], [0, -52]);
  const leftFanRot = useTransform(heroProgress, [0, 1], [-11, -18]);
  const rightFanX = useTransform(heroProgress, [0, 1], [0, 52]);
  const rightFanRot = useTransform(heroProgress, [0, 1], [11, 18]);
  const haloScale = useTransform(heroProgress, [0, 1], [1, 1.25]);

  return (
    <section ref={heroRef} className="apple-hero">
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -220,
          left: '50%',
          translateX: '-50%',
          width: 'min(1180px, 120vw)',
          height: 620,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(245,183,0,0.13) 0%, rgba(56,189,248,0.08) 42%, transparent 72%)',
          filter: 'blur(42px)',
          scale: haloScale,
          pointerEvents: 'none',
        }}
      />

      <div className="container apple-hero__inner">
        <motion.div
          className="apple-hero__copy"
          style={{ y: textY, opacity: textOpacity }}
        >
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 10px #22c55e',
                position: 'relative',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: -2,
                  borderRadius: '50%',
                  border: '1.5px solid #22c55e',
                  animation: 'pulseRing 2s ease-out infinite',
                }}
              />
            </span>
            ₹{APP_CONFIG.farePerRide} per ride date · Weekly UPI settlement
          </motion.span>

          <motion.h1
            className="apple-hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            Ride together.
            <br />
            <span className="hero__gradient">Settle up weekly.</span>
          </motion.h1>

          <motion.p
            className="apple-hero__desc"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.55 }}
          >
            Check in on ride days. One volunteer covers the fare. Reimburse them once a week with
            zero daily cash hassle.
          </motion.p>

          <motion.div
            className="apple-hero__cta"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.5 }}
          >
            <motion.a
              href={APP_CONFIG.apkUrl}
              download={APP_CONFIG.apkFilename}
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Download size={18} strokeWidth={2.4} />
              Download Android APK
            </motion.a>
            <motion.button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={onPlayStore}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Smartphone size={17} />
              Google Play · Coming soon
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Triple-device Apple Pro stage: real captured app screens flanking interactive hero phone */}
        <div className="apple-hero__stage">
          <div className="hero-trio">
            {/* Left real app screenshot */}
            <motion.div
              aria-hidden="true"
              className="hero-side-phone hero-side-phone--left"
              initial={{ opacity: 0, x: 40, rotate: -4 }}
              animate={{ opacity: 0.88, x: 0, rotate: -11 }}
              transition={{ delay: 0.42, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ x: leftFanX, rotate: leftFanRot }}
            >
              <img src="/screenshots/app-login.png" alt="" className="hero-side-img" />
            </motion.div>

            {/* Right real app screenshot */}
            <motion.div
              aria-hidden="true"
              className="hero-side-phone hero-side-phone--right"
              initial={{ opacity: 0, x: -40, rotate: 4 }}
              animate={{ opacity: 0.88, x: 0, rotate: 11 }}
              transition={{ delay: 0.48, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ x: rightFanX, rotate: rightFanRot }}
            >
              <img src="/screenshots/app-help.png" alt="" className="hero-side-img" />
            </motion.div>

            {/* Center interactive hardware */}
            <motion.div
              style={{
                rotateX: phoneRotateX,
                scale: phoneScale,
                y: phoneLiftY,
                transformStyle: 'preserve-3d',
                position: 'relative',
                zIndex: 3,
              }}
            >
              <HeroPhone scrollProgress={heroProgress} />
            </motion.div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 110,
          background: 'linear-gradient(180deg, transparent 0%, #070b14 100%)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      />
    </section>
  );
}
