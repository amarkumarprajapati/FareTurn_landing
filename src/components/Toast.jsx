import { AnimatePresence, motion } from 'framer-motion';
import { Info } from 'lucide-react';

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            left: 24,
            maxWidth: 400,
            marginLeft: 'auto',
            zIndex: 120,
            borderRadius: 16,
            padding: '14px 16px',
            background: '#11192c',
            border: '1px solid rgba(245,183,0,0.38)',
            boxShadow: '0 20px 50px -10px rgba(0,0,0,0.75)',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <Info size={18} color="#ffd042" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#f8fafc' }}>{toast.title}</div>
            <div style={{ fontSize: 12.5, color: '#cbd5e1', marginTop: 2, lineHeight: 1.45 }}>
              {toast.body}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
