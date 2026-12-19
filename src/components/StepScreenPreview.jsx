import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  HandCoins,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';

export default function StepScreenPreview({ step }) {
  return (
    <div
      style={{
        position: 'relative',
        padding: '18px 20px 18px',
        background: `radial-gradient(380px circle at 50% 0%, ${step.accent}24, transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(10,16,30,0.96) 100%)`,
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top metadata */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          gap: 10,
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: step.accent,
            background: `${step.accent}1a`,
            border: `1px solid ${step.accent}44`,
            padding: '3px 9px',
            borderRadius: 999,
          }}
        >
          STEP 0{step.num} · {step.tag}
        </span>
        <div style={{ display: 'flex', gap: 5 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              style={{
                width: n === step.num ? 18 : 6,
                height: 5,
                borderRadius: 999,
                background: n === step.num ? step.accent : 'rgba(255,255,255,0.16)',
                transition: 'width 0.25s ease',
              }}
            />
          ))}
        </div>
      </div>

      {/* Mini Android frame */}
      <div
        style={{
          width: '100%',
          maxWidth: 300,
          margin: '0 auto',
          borderRadius: 24,
          padding: 7,
          background: 'linear-gradient(155deg, #273247 0%, #111827 100%)',
          boxShadow: '0 20px 50px -14px rgba(0,0,0,0.85)',
        }}
      >
        <div
          style={{
            borderRadius: 18,
            background: '#0a1120',
            padding: '13px 14px 14px',
            minHeight: 236,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Status notch */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
            <div style={{ width: 42, height: 4, borderRadius: 999, background: '#1e293b' }} />
          </div>

          {step.id === 'join' && <JoinScreen accent={step.accent} />}
          {step.id === 'checkin' && <CheckinScreen accent={step.accent} />}
          {step.id === 'cover' && <CoverScreen accent={step.accent} />}
          {step.id === 'pay' && <PayScreen accent={step.accent} />}
          {step.id === 'verify' && <VerifyScreen accent={step.accent} />}
        </div>
      </div>

      {/* Caption */}
      <div style={{ marginTop: 14, textAlign: 'center', maxWidth: 340, marginInline: 'auto' }}>
        <div className="display-font" style={{ fontSize: 16.5, fontWeight: 700, color: '#f8fafc', lineHeight: 1.2 }}>
          {step.title}
        </div>
        <p style={{ fontSize: 12.5, color: '#94a3b8', lineHeight: 1.5, marginTop: 5 }}>
          {step.shortDesc}
        </p>
      </div>
    </div>
  );
}

function JoinScreen({ accent }) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 11,
            background: `${accent}20`,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <KeyRound size={17} />
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700 }}>Join a ride group</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Enter your 6-digit invite code</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, marginTop: 6 }}>
        {'BUS842'.split('').map((ch, idx) => (
          <motion.div
            key={`${ch}-${idx}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="mono"
            style={{
              height: 44,
              borderRadius: 10,
              background: '#111c33',
              border: `1px solid ${idx < 6 ? `${accent}70` : 'rgba(255,255,255,0.1)'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              fontWeight: 700,
              color: '#f8fafc',
            }}
          >
            {ch}
          </motion.div>
        ))}
      </div>

      <div
        style={{
          marginTop: 4,
          padding: 12,
          borderRadius: 13,
          background: 'rgba(255,255,255,0.035)',
          border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <Users size={15} color={accent} />
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Morning Express</div>
            <div style={{ fontSize: 10.5, color: '#94a3b8' }}>8 riders · ₹20 flat fare</div>
          </div>
        </div>
        <CheckCircle2 size={16} color="#22c55e" />
      </div>

      <div
        style={{
          marginTop: 'auto',
          padding: '11px',
          borderRadius: 12,
          background: accent,
          color: '#070b14',
          fontSize: 12.5,
          fontWeight: 700,
          textAlign: 'center',
        }}
      >
        Join Morning Express
      </div>
    </>
  );
}

function CheckinScreen({ accent }) {
  const days = [
    { label: 'Mon', done: true },
    { label: 'Tue', done: true },
    { label: 'Wed', done: true },
    { label: 'Thu', done: false },
    { label: 'Fri', done: false },
  ];
  return (
    <>
      <div style={{ fontSize: 13.5, fontWeight: 700 }}>This week&apos;s ride days</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
        {days.map((d) => (
          <div
            key={d.label}
            style={{
              borderRadius: 12,
              padding: '10px 4px',
              textAlign: 'center',
              background: d.done ? `${accent}1e` : 'rgba(255,255,255,0.035)',
              border: d.done ? `1px solid ${accent}70` : '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ fontSize: 10.5, color: d.done ? '#ffd042' : '#94a3b8', fontWeight: 600 }}>
              {d.label}
            </div>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                margin: '7px auto 0',
                background: d.done ? accent : 'rgba(255,255,255,0.08)',
                color: d.done ? '#070b14' : '#64748b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {d.done ? <Check size={13} strokeWidth={3} /> : <span style={{ fontSize: 11 }}>–</span>}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: 12,
          borderRadius: 13,
          background: 'rgba(34,197,94,0.12)',
          border: '1px solid rgba(34,197,94,0.34)',
          display: 'flex',
          alignItems: 'center',
          gap: 9,
        }}
      >
        <CheckCircle2 size={17} color="#4ade80" />
        <div>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Wednesday checked in</div>
          <div style={{ fontSize: 10.5, color: '#bbf7d0' }}>3 rides logged · ₹60 so far</div>
        </div>
      </div>

      <div
        style={{
          marginTop: 'auto',
          padding: '11px',
          borderRadius: 12,
          background: accent,
          color: '#070b14',
          fontSize: 12.5,
          fontWeight: 700,
          textAlign: 'center',
        }}
      >
        Mark I&apos;m riding
      </div>
    </>
  );
}

function CoverScreen({ accent }) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 11,
            background: `${accent}22`,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <HandCoins size={17} />
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700 }}>Today&apos;s payer</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>One tap volunteers the whole bus</div>
        </div>
      </div>

      <div
        style={{
          borderRadius: 15,
          padding: 14,
          background: 'linear-gradient(135deg, rgba(129,140,248,0.18), rgba(30,41,59,0.5))',
          border: `1px solid ${accent}55`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Arjun M.</span>
          <span
            style={{
              fontSize: 9.5,
              fontWeight: 700,
              padding: '3px 8px',
              borderRadius: 999,
              background: accent,
              color: '#070b14',
            }}
          >
            PAYING
          </span>
        </div>
        <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 6 }}>
          Covered 6 riders · ₹120 total front-paid
        </div>
        <div
          className="mono"
          style={{
            marginTop: 10,
            padding: '8px 10px',
            borderRadius: 9,
            background: 'rgba(7,11,20,0.65)',
            border: '1px solid rgba(255,255,255,0.08)',
            fontSize: 11.5,
            color: '#e2e8f0',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>arjun@upi</span>
          <span style={{ color: '#4ade80' }}>Saved</span>
        </div>
      </div>

      <div
        style={{
          marginTop: 'auto',
          padding: '11px',
          borderRadius: 12,
          border: `1px solid ${accent}60`,
          background: `${accent}18`,
          color: '#e0e7ff',
          fontSize: 12,
          fontWeight: 600,
          textAlign: 'center',
        }}
      >
        I&apos;m paying today
      </div>
    </>
  );
}

function PayScreen({ accent }) {
  const rows = [
    { d: 'Mon, Dec 14', by: 'Kavya' },
    { d: 'Tue, Dec 15', by: 'Arjun' },
    { d: 'Wed, Dec 16', by: 'Arjun' },
  ];
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13.5, fontWeight: 700 }}>Weekly payments</div>
        <span className="mono" style={{ fontSize: 11, color: accent }}>3 selected</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map((r) => (
          <div
            key={r.d}
            style={{
              padding: '10px 12px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${accent}45`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 6,
                  background: accent,
                  color: '#070b14',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{r.d}</div>
                <div style={{ fontSize: 10.5, color: '#94a3b8' }}>To {r.by}</div>
              </div>
            </div>
            <span className="mono tabular" style={{ fontSize: 12.5, fontWeight: 700 }}>
              ₹20
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 'auto',
          padding: '12px',
          borderRadius: 13,
          background: 'linear-gradient(135deg, #ffd042, #f5b700)',
          color: '#070b14',
          fontSize: 12.5,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 7,
        }}
      >
        <Wallet size={15} />
        Pay ₹60 via UPI
      </div>
    </>
  );
}

function VerifyScreen({ accent }) {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13.5, fontWeight: 700 }}>Settlement status</div>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            fontSize: 10.5,
            color: '#94a3b8',
          }}
        >
          <RefreshCw size={11} /> Updated
        </span>
      </div>

      <div
        style={{
          borderRadius: 16,
          padding: '18px 14px',
          textAlign: 'center',
          background: 'rgba(34,197,94,0.1)',
          border: '1px solid rgba(34,197,94,0.34)',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: '#22c55e',
            color: '#052e16',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 10px',
          }}
        >
          <ShieldCheck size={24} />
        </div>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#f8fafc' }}>₹60 Verified Paid</div>
        <div style={{ fontSize: 11, color: '#bbf7d0', marginTop: 3 }}>
          Mon, Tue &amp; Wed are all settled
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {['Mon, Dec 14', 'Tue, Dec 15', 'Wed, Dec 16'].map((d) => (
          <div
            key={d}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 11.5,
              padding: '8px 10px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <span style={{ color: '#cbd5e1' }}>{d}</span>
            <span style={{ color: accent, fontWeight: 700 }}>Paid · ₹20</span>
          </div>
        ))}
      </div>
    </>
  );
}
