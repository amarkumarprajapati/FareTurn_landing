import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, ShieldCheck, Users, Zap } from 'lucide-react';

export default function FeaturesSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftColY = useTransform(scrollYProgress, [0, 1], [18, -12]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [28, -18]);

  return (
    <section
      id="app-preview"
      ref={sectionRef}
      style={{ padding: '104px 0 96px', position: 'relative' }}
    >
      <div className="container">
        {/* Minimal Apple/Pixel editorial header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 60px' }}
        >
          <span className="eyebrow-subtle" style={{ marginBottom: 18 }}>
            Designed for commuters
          </span>
          <h2 className="bento-title">
            Built for zero
            <br />
            <span className="hero__gradient">daily friction.</span>
          </h2>
          <p className="section-sub" style={{ margin: '18px auto 0' }}>
            Every interaction takes one tap. No spreadsheets, no morning cash scramble, no chasing
            group chats.
          </p>
        </motion.div>

        {/* Asymmetric Apple-style Bento Theater */}
        <div className="bento-grid">
          {/* Tile 1 — Large Hero Tile: Flat ₹20 Fare */}
          <motion.article
            className="bento-tile bento-tile--wide bento-tile--amber"
            style={{ y: leftColY }}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
          >
            <div className="bento-tile__content">
              <span className="bento-kicker" style={{ color: '#ffd042' }}>
                Simple pricing
              </span>
              <div className="bento-huge tabular">
                ₹20
                <span className="bento-huge-sub">/ ride</span>
              </div>
              <p className="bento-copy">
                Flat, predictable fare on every checked-in date. Skip a day? Pay nothing for it.
              </p>
            </div>

            {/* Ambient visual — stacked day pills */}
            <div className="bento-visual-pills" aria-hidden="true">
              {[
                { d: 'Mon', active: true },
                { d: 'Tue', active: true },
                { d: 'Wed', active: true },
                { d: 'Thu', active: false },
                { d: 'Fri', active: true },
              ].map((item, idx) => (
                <motion.div
                  key={item.d}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.45 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    padding: '10px 14px',
                    borderRadius: 14,
                    background: item.active ? 'rgba(245,183,0,0.14)' : 'rgba(255,255,255,0.03)',
                    border: item.active
                      ? '1px solid rgba(245,183,0,0.36)'
                      : '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 600, color: item.active ? '#f8fafc' : '#64748b' }}>
                    {item.d}
                  </span>
                  <span
                    className="mono tabular"
                    style={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: item.active ? '#ffd042' : '#475569',
                    }}
                  >
                    {item.active ? '₹20' : '—'}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.article>

          {/* Tile 2 — Tall/Square: 1 Code to Join */}
          <motion.article
            className="bento-tile bento-tile--sky"
            style={{ y: rightColY }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            whileHover={{ y: -4 }}
          >
            <div className="bento-icon-chip" style={{ color: '#38bdf8', background: 'rgba(56,189,248,0.14)', borderColor: 'rgba(56,189,248,0.32)' }}>
              <Users size={20} />
            </div>
            <div style={{ marginTop: 18 }}>
              <span className="bento-kicker" style={{ color: '#38bdf8' }}>
                For ride groups
              </span>
              <h3 className="bento-heading">One code. Everyone in.</h3>
              <p className="bento-copy">
                Share a 6-character invite code with your daily route group.
              </p>
            </div>
            <div
              className="mono"
              style={{
                marginTop: 'auto',
                padding: '16px 14px',
                borderRadius: 16,
                background: 'rgba(7,11,20,0.68)',
                border: '1px solid rgba(56,189,248,0.28)',
                textAlign: 'center',
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: '#7dd3fc',
              }}
            >
              BUS842
            </div>
          </motion.article>

          {/* Tile 3 — Weekly UPI Settlement */}
          <motion.article
            className="bento-tile bento-tile--indigo"
            style={{ y: leftColY }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.12 }}
            whileHover={{ y: -4 }}
          >
            <div className="bento-icon-chip" style={{ color: '#a5b4fc', background: 'rgba(129,140,248,0.14)', borderColor: 'rgba(129,140,248,0.32)' }}>
              <Zap size={20} />
            </div>
            <div style={{ marginTop: 18 }}>
              <span className="bento-kicker" style={{ color: '#a5b4fc' }}>
                Weekly settlement
              </span>
              <h3 className="bento-heading">1× checkout every week.</h3>
              <p className="bento-copy">
                Bundle all checked-in dates into a single UPI payment to the volunteer payer.
              </p>
            </div>
            <div
              style={{
                marginTop: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 14,
                background: 'rgba(129,140,248,0.12)',
                border: '1px solid rgba(129,140,248,0.28)',
              }}
            >
              <span style={{ fontSize: 12.5, color: '#e0e7ff', fontWeight: 600 }}>5 rides bundled</span>
              <span className="mono" style={{ fontSize: 13.5, fontWeight: 700, color: '#fff' }}>₹100 → 1 tap</span>
            </div>
          </motion.article>

          {/* Tile 4 — Large Wide: Clear & Verified */}
          <motion.article
            className="bento-tile bento-tile--wide bento-tile--green"
            style={{ y: rightColY }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.16 }}
            whileHover={{ y: -4 }}
          >
            <div className="bento-tile__content">
              <div className="bento-icon-chip" style={{ color: '#4ade80', background: 'rgba(34,197,94,0.14)', borderColor: 'rgba(34,197,94,0.34)', marginBottom: 16 }}>
                <ShieldCheck size={20} />
              </div>
              <span className="bento-kicker" style={{ color: '#4ade80' }}>
                Clear &amp; trackable
              </span>
              <h3 className="bento-heading" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)' }}>
                Every ride verified.
                <br />
                Zero awkward reminders.
              </h3>
              <p className="bento-copy">
                Both you and the payer see exact Paid or Pending statuses in one shared history.
              </p>
            </div>

            <div className="bento-receipt" aria-hidden="true">
              {[
                { name: 'Asha Nair', amount: '₹80', state: 'Paid' },
                { name: 'Rohan S.', amount: '₹60', state: 'Paid' },
                { name: 'Meera K.', amount: '₹100', state: 'Paid' },
              ].map((row, idx) => (
                <motion.div
                  key={row.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.18 + idx * 0.08 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 14,
                    background: 'rgba(7,11,20,0.68)',
                    border: '1px solid rgba(34,197,94,0.25)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: '#22c55e',
                        color: '#052e16',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: '#f8fafc' }}>{row.name}</span>
                  </div>
                  <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: '#4ade80' }}>
                    {row.amount} · {row.state}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
