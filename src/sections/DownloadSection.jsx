import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Info, Smartphone } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { APP_CONFIG } from '../config.js';

export default function DownloadSection({ onPlayStore }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  const iconScale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const iconY = useTransform(scrollYProgress, [0, 1], [42, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.25, 0.9]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);

  return (
    <section
      id="download"
      ref={sectionRef}
      style={{
        position: 'relative',
        padding: '120px 0 112px',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #070b14 0%, #091020 55%, #070b14 100%)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Subtle Apple-style studio horizon halo */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: '38%',
          translateX: '-50%',
          translateY: '-50%',
          width: 'min(820px, 95vw)',
          height: 460,
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(245,183,0,0.2) 0%, rgba(56,189,248,0.09) 42%, transparent 72%)',
          filter: 'blur(64px)',
          opacity: glowOpacity,
          scale: glowScale,
          pointerEvents: 'none',
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Floating hero app icon */}
        <motion.div
          style={{
            scale: iconScale,
            y: iconY,
            marginBottom: 28,
            padding: 14,
            borderRadius: 30,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(245,183,0,0.28)',
            boxShadow:
              '0 28px 70px -18px rgba(245,183,0,0.35), inset 0 1px 0 rgba(255,255,255,0.22)',
          }}
        >
          <Logo size={68} showText={false} />
        </motion.div>

        <motion.span
          className="eyebrow-subtle"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: 18 }}
        >
          {APP_CONFIG.platform} · v{APP_CONFIG.version}
        </motion.span>

        <motion.h2
          className="dl-title"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Get FareTurn.
          <br />
          <span className="hero__gradient">Ride lighter.</span>
        </motion.h2>

        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.08, duration: 0.55 }}
          style={{ marginTop: 18, maxWidth: 490 }}
        >
          Download the Android preview APK and set up your ride group in under a minute.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.14, duration: 0.55 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 12,
            marginTop: 32,
          }}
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

        {/* Minimal Apple/Pixel horizontal release spec strip */}
        <motion.div
          className="dl-specs"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.2, duration: 0.55 }}
        >
          {[
            { label: 'Version', value: `v${APP_CONFIG.version}` },
            { label: 'Build', value: `#${APP_CONFIG.build}` },
            { label: 'Size', value: APP_CONFIG.size },
            { label: 'Requires', value: 'Android 8.0+' },
          ].map((item) => (
            <div key={item.label} className="dl-spec-item">
              <span className="dl-spec-label">{item.label}</span>
              <span className="mono dl-spec-value">{item.value}</span>
            </div>
          ))}
        </motion.div>

        <p
          style={{
            fontSize: 12.5,
            color: '#64748b',
            marginTop: 22,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <Info size={13} color="#f5b700" style={{ flexShrink: 0 }} />
          First APK install? Allow &ldquo;Install unknown apps&rdquo; in Android settings once.
        </p>
      </div>
    </section>
  );
}
