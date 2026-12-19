import { useState } from 'react';
import { AnimatePresence, motion, useTransform } from 'framer-motion';
import {
  Bell,
  Bus,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  RotateCcw,
  Users,
  Wallet,
} from 'lucide-react';

const TABS = [
  { id: 'today', label: 'Today', icon: Bus },
  { id: 'history', label: 'History', icon: CalendarDays },
  { id: 'alerts', label: 'Alerts', icon: Bell },
  { id: 'group', label: 'Group', icon: Users },
];

export default function HeroPhone({ scrollProgress }) {
  const [checkedIn, setCheckedIn] = useState(true);
  const [tab, setTab] = useState('today');
  const [copied, setCopied] = useState(false);

  const phoneY = useTransform(scrollProgress, [0, 1], [0, -56]);
  const phoneRotate = useTransform(scrollProgress, [0, 1], [0, -3.5]);
  const phoneScale = useTransform(scrollProgress, [0, 1], [1, 0.94]);
  const chipTopY = useTransform(scrollProgress, [0, 1], [0, -90]);
  const chipBottomY = useTransform(scrollProgress, [0, 1], [0, 62]);
  const glowScale = useTransform(scrollProgress, [0, 1], [1, 1.25]);

  const weeklyCount = checkedIn ? 3 : 2;
  const weeklyDue = weeklyCount * 20;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="phone-stage">
      {/* Ambient radial glow behind phone */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 360,
          height: 480,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(245,183,0,0.24) 0%, rgba(56,189,248,0.14) 45%, transparent 72%)',
          filter: 'blur(42px)',
          pointerEvents: 'none',
          scale: glowScale,
        }}
      />

      {/* Floating chip — top left */}
      <motion.div
        className="float-chip float-chip--top"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.65, duration: 0.6 }}
        style={{ y: chipTopY }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 11,
            background: 'rgba(34, 197, 94, 0.16)',
            border: '1px solid rgba(34, 197, 94, 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4ade80',
          }}
        >
          <CheckCircle2 size={18} />
        </div>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#f8fafc' }}>
            {checkedIn ? 'Checked in today' : 'Not checked in'}
          </div>
          <div style={{ fontSize: 11.5, color: '#94a3b8' }}>
            {checkedIn ? 'Route 14 · Morning bus' : 'Tap button to ride'}
          </div>
        </div>
      </motion.div>

      {/* Floating chip — bottom right */}
      <motion.div
        className="float-chip float-chip--bottom"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        style={{ y: chipBottomY }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 11,
            background: 'rgba(245, 183, 0, 0.16)',
            border: '1px solid rgba(245, 183, 0, 0.36)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffd042',
          }}
        >
          <Wallet size={18} />
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>Weekly due</div>
          <div
            className="display-font tabular"
            style={{ fontSize: 16, fontWeight: 800, color: '#f8fafc', lineHeight: 1.15 }}
          >
            ₹{weeklyDue}{' '}
            <span style={{ fontSize: 11.5, fontWeight: 600, color: '#94a3b8' }}>
              ({weeklyCount} rides)
            </span>
          </div>
        </div>
      </motion.div>

      {/* Phone shell wrapped in scroll parallax layer + gentle idle float */}
      <motion.div style={{ y: phoneY, rotate: phoneRotate, scale: phoneScale, zIndex: 2 }}>
        <div className="hero-float-bob">
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: 304,
              borderRadius: 44,
              padding: 10,
              background: 'linear-gradient(155deg, #2d374e 0%, #141a29 45%, #0c101a 100%)',
              boxShadow:
                '0 45px 95px -20px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.1), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
        {/* Screen */}
        <div
          style={{
            borderRadius: 34,
            overflow: 'hidden',
            background: '#0b1222',
            height: 576,
            display: 'flex',
            flexDirection: 'column',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Status bar & punch hole */}
          <div
            style={{
              height: 36,
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 11,
              fontWeight: 600,
              color: '#cbd5e1',
              background: '#0f1b38',
              position: 'relative',
            }}
          >
            <span className="tabular">8:15</span>
            <div
              style={{
                width: 64,
                height: 18,
                borderRadius: 999,
                background: '#050811',
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            />
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 10 }}>
              5G
              <span
                style={{
                  width: 18,
                  height: 9,
                  borderRadius: 2.5,
                  border: '1px solid rgba(255,255,255,0.55)',
                  padding: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <span style={{ width: '78%', height: '100%', background: '#4ade80', borderRadius: 1 }} />
              </span>
            </span>
          </div>

          {/* App header */}
          <div
            style={{
              padding: '12px 16px 14px',
              background: 'linear-gradient(180deg, #0f1b38 0%, #0b1222 100%)',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 800,
                  color: '#fff',
                }}
              >
                A
              </div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#f8fafc', lineHeight: 1.2 }}>
                  Asha Nair
                </div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>Morning Express · 8 riders</div>
              </div>
            </div>
            <span
              className="mono"
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                padding: '4px 8px',
                borderRadius: 999,
                background: 'rgba(245,183,0,0.14)',
                color: '#ffd042',
                border: '1px solid rgba(245,183,0,0.3)',
              }}
            >
              ₹20/day
            </span>
          </div>

          {/* Body content */}
          <div style={{ flex: 1, padding: 14, overflow: 'hidden', position: 'relative' }}>
            <AnimatePresence mode="wait">
              {tab === 'today' && (
                <motion.div
                  key="today"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}
                >
                  {/* Volunteer card */}
                  <div
                    style={{
                      borderRadius: 16,
                      padding: 13,
                      background: 'linear-gradient(135deg, #172554 0%, #1e3a8a 100%)',
                      border: '1px solid rgba(96,165,250,0.28)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 8,
                      }}
                    >
                      <span style={{ fontSize: 10.5, color: '#bfdbfe', fontWeight: 500 }}>
                        Wednesday, Dec 16
                      </span>
                      <span
                        style={{
                          fontSize: 9.5,
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: 999,
                          background: 'rgba(245,183,0,0.2)',
                          color: '#ffd042',
                        }}
                      >
                        PAYER SET
                      </span>
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>
                      Arjun is paying for everyone
                    </div>
                    <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 4, lineHeight: 1.45 }}>
                      Reimburse Arjun ₹20 after checking in. UPI saved: <span className="mono">arjun@upi</span>
                    </div>
                  </div>

                  {/* Ride status */}
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: '#94a3b8',
                        marginBottom: 8,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Your ride status
                    </div>

                    <div
                      style={{
                        borderRadius: 14,
                        padding: '12px 13px',
                        background: checkedIn
                          ? 'rgba(34, 197, 94, 0.12)'
                          : 'rgba(255, 255, 255, 0.04)',
                        border: checkedIn
                          ? '1px solid rgba(34, 197, 94, 0.38)'
                          : '1px solid rgba(255, 255, 255, 0.09)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                        <span
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            background: checkedIn ? '#22c55e' : 'rgba(255,255,255,0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: checkedIn ? '#052e16' : '#94a3b8',
                          }}
                        >
                          {checkedIn ? <Check size={14} strokeWidth={3} /> : <Clock size={13} />}
                        </span>
                        <div>
                          <div style={{ fontSize: 12.5, fontWeight: 700, color: '#f8fafc' }}>
                            {checkedIn ? 'Checked in for today' : 'Waiting for check-in'}
                          </div>
                          <div style={{ fontSize: 10.5, color: '#94a3b8' }}>
                            {checkedIn ? '₹20 added to this week' : 'Tap below if you rode'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive primary action */}
                  <button
                    type="button"
                    onClick={() => setCheckedIn((prev) => !prev)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 13,
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: 12.5,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 7,
                      background: checkedIn
                        ? 'linear-gradient(135deg, #ffd042, #f5b700)'
                        : 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
                      color: '#070b14',
                      boxShadow: checkedIn
                        ? '0 8px 20px -6px rgba(245,183,0,0.45)'
                        : '0 8px 20px -6px rgba(56,189,248,0.45)',
                      transition: 'transform 0.15s ease',
                    }}
                  >
                    {checkedIn ? (
                      <>
                        <Wallet size={14} strokeWidth={2.5} />
                        Pay for the week · ₹{weeklyDue}
                      </>
                    ) : (
                      <>
                        <Check size={14} strokeWidth={3} />
                        Mark I&apos;m riding
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCheckedIn((prev) => !prev)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: 11,
                      color: '#94a3b8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 5,
                      padding: 2,
                    }}
                  >
                    <RotateCcw size={11} />
                    {checkedIn ? 'Undo check-in (try clicking!)' : 'Tap to preview check-in'}
                  </button>

                  {/* Quick riders summary */}
                  <div
                    style={{
                      marginTop: 'auto',
                      borderRadius: 13,
                      padding: '10px 12px',
                      background: 'rgba(255,255,255,0.035)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {['#f5b700', '#38bdf8', '#22c55e', '#a78bfa'].map((bg, i) => (
                        <span
                          key={bg}
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            background: bg,
                            border: '2px solid #0b1222',
                            marginLeft: i === 0 ? 0 : -7,
                            fontSize: 9,
                            fontWeight: 800,
                            color: '#070b14',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {['A', 'K', 'R', 'M'][i]}
                        </span>
                      ))}
                    </div>
                    <span style={{ fontSize: 11, color: '#cbd5e1', fontWeight: 600 }}>
                      {checkedIn ? 6 : 5} riding today
                    </span>
                  </div>
                </motion.div>
              )}

              {tab === 'history' && (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 9 }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#f8fafc', marginBottom: 2 }}>
                    This week · Dec 14 – 19
                  </div>
                  {[
                    { day: 'Wed, Dec 16', payer: 'Arjun', status: checkedIn ? 'Unpaid' : 'Skipped' },
                    { day: 'Tue, Dec 15', payer: 'Arjun', status: 'Unpaid' },
                    { day: 'Mon, Dec 14', payer: 'Kavya', status: 'Unpaid' },
                    { day: 'Fri, Dec 11', payer: 'Arjun', status: 'Paid' },
                    { day: 'Thu, Dec 10', payer: 'Rohan', status: 'Paid' },
                  ].map((item) => {
                    const isPaid = item.status === 'Paid';
                    const isSkipped = item.status === 'Skipped';
                    return (
                      <div
                        key={item.day}
                        style={{
                          borderRadius: 12,
                          padding: '10px 12px',
                          background: 'rgba(255,255,255,0.035)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 600, color: '#f8fafc' }}>{item.day}</div>
                          <div style={{ fontSize: 10.5, color: '#94a3b8' }}>Paid by {item.payer}</div>
                        </div>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '3px 8px',
                            borderRadius: 999,
                            background: isPaid
                              ? 'rgba(34,197,94,0.16)'
                              : isSkipped
                              ? 'rgba(148,163,184,0.14)'
                              : 'rgba(245,183,0,0.16)',
                            color: isPaid ? '#4ade80' : isSkipped ? '#94a3b8' : '#ffd042',
                          }}
                        >
                          {isSkipped ? 'Skipped' : `${item.status} · ₹20`}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {tab === 'alerts' && (
                <motion.div
                  key="alerts"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#f8fafc', marginBottom: 2 }}>
                    Recent activity
                  </div>
                  {[
                    { title: 'Arjun volunteered to pay', time: '12m ago', dot: '#f5b700' },
                    { title: 'Last week settled (₹80)', time: '2d ago', dot: '#22c55e' },
                    { title: 'Meera joined Morning Express', time: '4d ago', dot: '#38bdf8' },
                    { title: 'Weekly reminder · Settle Friday', time: '5d ago', dot: '#818cf8' },
                  ].map((note) => (
                    <div
                      key={note.title}
                      style={{
                        borderRadius: 12,
                        padding: '12px',
                        background: 'rgba(255,255,255,0.035)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        display: 'flex',
                        gap: 10,
                        alignItems: 'flex-start',
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: note.dot,
                          marginTop: 5,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: '#f8fafc' }}>
                          {note.title}
                        </div>
                        <div style={{ fontSize: 10.5, color: '#64748b', marginTop: 2 }}>{note.time}</div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {tab === 'group' && (
                <motion.div
                  key="group"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div
                    style={{
                      borderRadius: 14,
                      padding: 13,
                      background: 'rgba(245,183,0,0.09)',
                      border: '1px solid rgba(245,183,0,0.28)',
                    }}
                  >
                    <div style={{ fontSize: 10.5, color: '#ffd042', fontWeight: 600 }}>INVITE CODE</div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 4,
                      }}
                    >
                      <span className="mono" style={{ fontSize: 19, fontWeight: 700, letterSpacing: '0.08em' }}>
                        BUS842
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        style={{
                          background: '#f5b700',
                          color: '#070b14',
                          border: 'none',
                          borderRadius: 8,
                          padding: '6px 10px',
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Copy size={11} />
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  {[
                    { name: 'Arjun M.', role: 'Volunteer payer today' },
                    { name: 'Asha Nair', role: 'You · Member' },
                    { name: 'Kavya R.', role: 'Group owner' },
                    { name: 'Rohan S.', role: 'Member' },
                  ].map((m) => (
                    <div
                      key={m.name}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 12,
                        background: 'rgba(255,255,255,0.035)',
                        border: '1px solid rgba(255,255,255,0.07)',
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#f8fafc' }}>{m.name}</div>
                      <div style={{ fontSize: 10.5, color: '#94a3b8' }}>{m.role}</div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom nav bar */}
          <div
            style={{
              height: 62,
              background: '#0a101d',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              padding: '6px 8px 8px',
            }}
          >
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 3,
                    color: active ? '#f5b700' : '#64748b',
                    fontSize: 10,
                    fontWeight: active ? 700 : 500,
                    transition: 'color 0.15s ease',
                  }}
                >
                  <Icon size={17} strokeWidth={active ? 2.4 : 1.9} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
