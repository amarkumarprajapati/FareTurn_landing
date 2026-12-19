import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Check, HandCoins, ShieldCheck } from 'lucide-react';

const SCENES = [
  {
    id: 'ride',
    step: '01',
    chip: 'Check in',
    ghost: 'RIDE',
    headline: 'Check in.',
    highlight: 'One tap.',
    copy: 'Open Today as you board and tap once. You only pay for the exact days you actually ride — ₹20 flat.',
    accent: '#38bdf8',
  },
  {
    id: 'cover',
    step: '02',
    chip: 'Volunteer',
    ghost: 'COVER',
    headline: 'One payer.',
    highlight: 'Zero coins.',
    copy: 'A single volunteer taps "I’m paying today" and saves their UPI ID once. Nobody scrambles for change.',
    accent: '#f5b700',
  },
  {
    id: 'paid',
    step: '03',
    chip: 'Settled',
    ghost: 'PAID',
    headline: 'Settled once.',
    highlight: 'Every week.',
    copy: 'Pick your checked-in dates, reimburse the payer in one clean UPI transaction, and see every day turn Verified Paid.',
    accent: '#22c55e',
  },
];

export default function AppleShowcaseSection() {
  const runwayRef = useRef(null);
  const [sceneIdx, setSceneIdx] = useState(0);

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
    if (v < 0.34) setSceneIdx(0);
    else if (v < 0.67) setSceneIdx(1);
    else setSceneIdx(2);
  });

  // Phone 3D choreography scrubbed by scroll
  const phoneRotateY = useTransform(smooth, [0, 0.33, 0.66, 1], [-18, -6, 14, -8]);
  const phoneRotateX = useTransform(smooth, [0, 0.33, 0.66, 1], [10, 2, -4, 3]);
  const phoneScale = useTransform(smooth, [0, 0.16, 0.5, 0.85, 1], [0.86, 1.0, 1.05, 1.02, 0.96]);
  const phoneY = useTransform(smooth, [0, 0.5, 1], [28, -8, 12]);

  // Ambient halo color & drift
  const glowColor = useTransform(
    smooth,
    [0, 0.5, 1],
    ['rgba(56, 189, 248, 0.24)', 'rgba(245, 183, 0, 0.24)', 'rgba(34, 197, 94, 0.24)']
  );
  const glowX = useTransform(smooth, [0, 0.5, 1], ['-12%', '10%', '-6%']);

  // Giant background ghost word parallax
  const ghostX = useTransform(smooth, [0, 1], ['10%', '-16%']);

  // Copy cross-fades
  const s0Opacity = useTransform(smooth, [0, 0.22, 0.32], [1, 1, 0]);
  const s0Y = useTransform(smooth, [0, 0.22, 0.32], [0, 0, -28]);

  const s1Opacity = useTransform(smooth, [0.28, 0.4, 0.58, 0.68], [0, 1, 1, 0]);
  const s1Y = useTransform(smooth, [0.28, 0.4, 0.58, 0.68], [28, 0, 0, -28]);

  const s2Opacity = useTransform(smooth, [0.64, 0.76, 1], [0, 1, 1]);
  const s2Y = useTransform(smooth, [0.64, 0.76, 1], [28, 0, 0]);

  const jumpToScene = (idx) => {
    const el = runwayRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const targetFrac = idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.92;
    const top = el.getBoundingClientRect().top + window.scrollY + total * targetFrac;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const opacities = [s0Opacity, s1Opacity, s2Opacity];
  const yOffsets = [s0Y, s1Y, s2Y];
  const activeScene = SCENES[sceneIdx];

  return (
    <section
      id="showcase"
      ref={runwayRef}
      aria-label="FareTurn product showcase"
      className="apple-runway"
    >
      <div className="apple-sticky">
        {/* Soft studio backdrop glow */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'min(760px, 90vw)',
            height: 'min(760px, 90vw)',
            borderRadius: '50%',
            background: glowColor,
            filter: 'blur(110px)',
            x: glowX,
            pointerEvents: 'none',
            transition: 'background 0.4s ease',
          }}
        />

        {/* Giant editorial ghost word */}
        <motion.div
          aria-hidden="true"
          className="display-font apple-ghost"
          style={{ x: ghostX }}
        >
          {activeScene.ghost}
        </motion.div>

        <div className="container apple-stage">
          {/* Left editorial headline column */}
          <div className="apple-copy-col">
            {SCENES.map((scene, idx) => (
              <motion.div
                key={scene.id}
                className="apple-copy-slide"
                style={{
                  opacity: opacities[idx],
                  y: yOffsets[idx],
                  pointerEvents: sceneIdx === idx ? 'auto' : 'none',
                }}
              >
                <span
                  className="mono"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: scene.accent,
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 2,
                      borderRadius: 999,
                      background: scene.accent,
                    }}
                  />
                  {scene.step} · {scene.chip}
                </span>

                <h2 className="apple-headline">
                  {scene.headline}
                  <br />
                  <span style={{ color: scene.accent }}>{scene.highlight}</span>
                </h2>

                <p className="apple-desc">{scene.copy}</p>
              </motion.div>
            ))}
          </div>

          {/* Right 3D scrubbed hardware showcase */}
          <div className="apple-device-col">
            <motion.div
              className="apple-device-frame"
              style={{
                rotateY: phoneRotateY,
                rotateX: phoneRotateX,
                scale: phoneScale,
                y: phoneY,
              }}
            >
              {/* Glass edge specular highlight */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 46,
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 32%, transparent 70%, rgba(255,255,255,0.08) 100%)',
                  pointerEvents: 'none',
                  zIndex: 5,
                }}
              />

              <div className="apple-screen">
                {/* Notch & status */}
                <div className="apple-status">
                  <span className="tabular">8:15</span>
                  <span className="apple-island" />
                  <span style={{ fontSize: 10, color: '#94a3b8' }}>5G</span>
                </div>

                {/* Screen 1 — Check in */}
                <motion.div
                  className="apple-screen-layer"
                  style={{ opacity: s0Opacity, y: s0Y }}
                >
                  <div className="apple-screen-kicker" style={{ color: '#38bdf8' }}>
                    Wednesday · Morning Bus
                  </div>
                  <div className="display-font" style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                    Ready to ride?
                  </div>

                  <div
                    style={{
                      marginTop: 28,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 18,
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        width: 112,
                        height: 112,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(56,189,248,0.26) 0%, rgba(56,189,248,0.04) 70%)',
                        border: '1px solid rgba(56,189,248,0.45)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 40px rgba(56,189,248,0.25)',
                      }}
                    >
                      <div
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: '50%',
                          background: '#38bdf8',
                          color: '#051320',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Check size={34} strokeWidth={3} />
                      </div>
                    </motion.div>

                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>Checked in for today</div>
                      <div className="mono" style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>
                        ₹20 added to this week
                      </div>
                    </div>
                  </div>

                  <div className="apple-screen-pill" style={{ background: 'rgba(56,189,248,0.14)', borderColor: 'rgba(56,189,248,0.35)', color: '#7dd3fc' }}>
                    6 of 8 riders boarded
                  </div>
                </motion.div>

                {/* Screen 2 — Volunteer pays */}
                <motion.div
                  className="apple-screen-layer"
                  style={{ opacity: s1Opacity, y: s1Y }}
                >
                  <div className="apple-screen-kicker" style={{ color: '#ffd042' }}>
                    Volunteer payer
                  </div>
                  <div className="display-font" style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                    Arjun covered it.
                  </div>

                  <div
                    style={{
                      marginTop: 22,
                      padding: 18,
                      borderRadius: 20,
                      background: 'linear-gradient(155deg, rgba(245,183,0,0.18), rgba(255,255,255,0.03))',
                      border: '1px solid rgba(245,183,0,0.38)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 14,
                          background: '#f5b700',
                          color: '#070b14',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <HandCoins size={22} strokeWidth={2.2} />
                      </div>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 700 }}>Arjun M.</div>
                        <div style={{ fontSize: 12, color: '#fde68a' }}>Paying for 6 riders</div>
                      </div>
                    </div>

                    <div
                      className="mono"
                      style={{
                        marginTop: 18,
                        padding: '11px 12px',
                        borderRadius: 12,
                        background: 'rgba(7,11,20,0.75)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 12.5,
                      }}
                    >
                      <span style={{ color: '#f8fafc' }}>arjun@upi</span>
                      <span style={{ color: '#4ade80' }}>Saved</span>
                    </div>
                  </div>

                  <div
                    className="apple-screen-pill"
                    style={{
                      background: 'rgba(245,183,0,0.14)',
                      borderColor: 'rgba(245,183,0,0.36)',
                      color: '#fde68a',
                    }}
                  >
                    ₹120 front-paid · 0 cash hassle
                  </div>
                </motion.div>

                {/* Screen 3 — Settled */}
                <motion.div
                  className="apple-screen-layer"
                  style={{ opacity: s2Opacity, y: s2Y }}
                >
                  <div className="apple-screen-kicker" style={{ color: '#4ade80' }}>
                    Friday settlement
                  </div>
                  <div className="display-font" style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>
                    All squared up.
                  </div>

                  <div
                    style={{
                      marginTop: 22,
                      padding: '22px 16px',
                      borderRadius: 22,
                      textAlign: 'center',
                      background: 'rgba(34,197,94,0.11)',
                      border: '1px solid rgba(34,197,94,0.38)',
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        background: '#22c55e',
                        color: '#052e16',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 12px',
                        boxShadow: '0 0 32px rgba(34,197,94,0.45)',
                      }}
                    >
                      <ShieldCheck size={30} />
                    </div>
                    <div className="display-font tabular" style={{ fontSize: 28, fontWeight: 800 }}>
                      ₹80
                    </div>
                    <div style={{ fontSize: 12.5, color: '#bbf7d0', marginTop: 3 }}>
                      4 ride dates · Verified Paid
                    </div>
                  </div>

                  <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {['Mon · Dec 14', 'Tue · Dec 15', 'Wed · Dec 16', 'Fri · Dec 18'].map((d) => (
                      <div
                        key={d}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 12,
                          padding: '6px 10px',
                          borderRadius: 10,
                          background: 'rgba(255,255,255,0.04)',
                        }}
                      >
                        <span style={{ color: '#cbd5e1' }}>{d}</span>
                        <span className="mono" style={{ color: '#4ade80', fontWeight: 600 }}>Paid</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Minimal Apple/Pixel bottom scroll indicator bar */}
        <div className="apple-bottom-bar" role="tablist" aria-label="Product showcase chapters">
          {SCENES.map((scene, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => jumpToScene(idx)}
                className={`apple-chapter-btn ${active ? 'apple-chapter-btn--active' : ''}`}
              >
                <span className="mono" style={{ fontSize: 10.5, opacity: 0.7 }}>
                  {scene.step}
                </span>
                <span>{scene.chip}</span>
              </button>
            );
          })}
          <div className="apple-bar-track" aria-hidden="true">
            <motion.div
              className="apple-bar-fill"
              style={{ scaleX: smooth, background: activeScene.accent }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
