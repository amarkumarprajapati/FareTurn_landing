import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import { APP_CONFIG } from '../config.js';

const FOOTER_GROUPS = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#app-preview' },
      { label: 'Showcase', href: '#showcase' },
      { label: 'How it works', href: '#how-it-works' },
    ],
  },
  {
    title: 'App',
    links: [
      { label: 'Download APK', href: APP_CONFIG.apkUrl, download: APP_CONFIG.apkFilename },
      { label: 'Google Play', href: '#download' },
      { label: `Preview v${APP_CONFIG.version}`, href: '#download' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '#help' },
      { label: 'Send feedback', href: '#help' },
    ],
  },
];

export default function FooterSection() {
  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [48, 0]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.85], [0.02, 0.085]);

  return (
    <footer ref={footerRef} className="site-footer">
      {/* Subtle sweeping top hairline */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-20px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          transformOrigin: '50% 50%',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(245,183,0,0.45) 50%, transparent 100%)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="footer-top">
          <div style={{ maxWidth: 320 }}>
            <Logo size={32} />
            <p style={{ fontSize: 13.5, color: '#64748b', lineHeight: 1.65, marginTop: 14 }}>
              Ride together. Settle up weekly. A calm, simple companion for daily bus commute
              groups.
            </p>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={13} />
              Back to top
            </button>
          </div>

          <div className="footer-cols">
            {FOOTER_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
              >
                <div className="footer-col-title">{group.title}</div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} download={link.download} className="footer-link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono" style={{ fontSize: 12, color: '#64748b' }}>
            © 2026 {APP_CONFIG.name} · v{APP_CONFIG.version} (Build {APP_CONFIG.build})
          </span>
          <span style={{ fontSize: 12.5, color: '#64748b' }}>
            ₹{APP_CONFIG.farePerRide} flat per ride date · Weekly UPI settlement
          </span>
        </div>
      </div>

      {/* Giant subtle Apple/Pixel-style scroll-rising wordmark */}
      <motion.div
        aria-hidden="true"
        className="display-font footer-wordmark"
        style={{ y: wordmarkY, opacity: wordmarkOpacity }}
      >
        Fare<span style={{ color: '#f5b700' }}>Turn</span>
      </motion.div>
    </footer>
  );
}
