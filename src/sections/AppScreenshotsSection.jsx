import { motion } from 'framer-motion';

const SCREENS = [
  {
    id: 'login',
    src: '/screenshots/app-login.png',
    alt: 'FareTurn Android app login screen',
    step: '01 · Sign in',
    accent: '#f5b700',
    title: 'Fast, clean sign in.',
    desc: 'Open FareTurn, enter your 10-digit mobile number or pick it from your SIM hint, and jump straight into your ride group.',
    detail: 'Zero clutter · Strict Indian & +91 mobile validation',
  },
  {
    id: 'register',
    src: '/screenshots/app-register.png',
    alt: 'FareTurn Android app create account screen',
    step: '02 · Onboarding',
    accent: '#38bdf8',
    title: 'New riders join in seconds.',
    desc: 'Three fields — name, mobile number, and password. After registering, enter your group’s invite code and start riding.',
    detail: 'Built-in password toggle · Smooth native transitions',
  },
  {
    id: 'help',
    src: '/screenshots/app-help.png',
    alt: 'FareTurn Android app help and feedback screen',
    step: '03 · Support',
    accent: '#4ade80',
    title: 'Help built right in.',
    desc: 'Expandable answers for joining groups, daily check-ins, pending UPI payments, and a direct feedback form inside the app.',
    detail: 'No external portals · Live 1,500-character counter',
  },
];

export default function AppScreenshotsSection() {
  return (
    <section
      id="screenshots"
      style={{
        padding: '104px 0 112px',
        position: 'relative',
        background: 'linear-gradient(180deg, #070b14 0%, #09101f 50%, #070b14 100%)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 76px' }}
        >
          <span className="eyebrow" style={{ marginBottom: 16 }}>
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 10px #22c55e',
              }}
            />
            Real Android app captures
          </span>
          <h2 className="section-heading">
            See <span className="hero__gradient">FareTurn</span> up close.
          </h2>
          <p className="section-sub" style={{ margin: '14px auto 0' }}>
            Actual screens captured directly from the Android preview build.
          </p>
        </motion.div>

        <div className="split-shots">
          {SCREENS.map((shot, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={shot.id}
                className={`split-shot ${reversed ? 'split-shot--reverse' : ''}`}
              >
                {/* Phone side — clean & prominent, zero text stacked below */}
                <motion.div
                  className="split-shot__media"
                  initial={{ opacity: 0, y: 34, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    aria-hidden="true"
                    className="split-shot__glow"
                    style={{
                      background: `radial-gradient(circle, ${shot.accent}26 0%, transparent 68%)`,
                    }}
                  />
                  <div className="split-phone">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="split-phone__img"
                    />
                  </div>
                </motion.div>

                {/* Copy side — airy Apple/Pixel editorial statement */}
                <motion.div
                  className="split-shot__copy"
                  initial={{ opacity: 0, x: reversed ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span
                    className="mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 9,
                      fontSize: 12,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: shot.accent,
                      marginBottom: 18,
                    }}
                  >
                    <span
                      style={{
                        width: 22,
                        height: 2,
                        borderRadius: 999,
                        background: shot.accent,
                      }}
                    />
                    {shot.step}
                  </span>

                  <h3 className="split-shot__title">{shot.title}</h3>
                  <p className="split-shot__desc">{shot.desc}</p>

                  <div className="mono split-shot__meta">{shot.detail}</div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
