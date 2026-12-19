import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Send } from 'lucide-react';
import { FAQS } from '../config.js';

export default function HelpFeedbackSection({ onOpenHelp }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [feedbackSent, setFeedbackSent] = useState(false);

  const helpRef = useRef(null);
  const { scrollYProgress: helpScroll } = useScroll({
    target: helpRef,
    offset: ['start end', 'center center'],
  });
  const faqParallaxY = useTransform(helpScroll, [0, 1], [28, 0]);
  const feedbackParallaxY = useTransform(helpScroll, [0, 1], [-18, 0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const trimmed = message.trim();
    if (!topic) nextErrors.topic = 'Please choose a topic.';
    if (trimmed.length < 10) nextErrors.message = 'Please enter at least 10 characters.';
    if (trimmed.length > 1500) nextErrors.message = 'Message must be 1,500 characters or fewer.';
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setFeedbackSent(true);
    setTopic('');
    setMessage('');
    setEmail('');
    setErrors({});
  };

  return (
    <section id="help" ref={helpRef} style={{ padding: '32px 0 108px' }}>
      <div className="container">
        <div className="help-grid">
          {/* FAQ Card */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            style={{
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              y: faqParallaxY,
            }}
          >
            <span className="eyebrow-subtle" style={{ alignSelf: 'flex-start', marginBottom: 14 }}>
              Support
            </span>
            <h2
              className="display-font"
              style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em' }}
            >
              Need help?
            </h2>
            <p style={{ fontSize: 14.5, color: '#94a3b8', marginTop: 6, marginBottom: 24 }}>
              Quick answers to common questions from ride groups.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    style={{
                      borderRadius: 15,
                      background: isOpen ? 'rgba(245, 183, 0, 0.065)' : 'rgba(255,255,255,0.025)',
                      border: isOpen
                        ? '1px solid rgba(245, 183, 0, 0.34)'
                        : '1px solid rgba(255,255,255,0.075)',
                      overflow: 'hidden',
                      transition: 'border-color 0.2s ease, background 0.2s ease',
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      style={{
                        width: '100%',
                        padding: '15px 18px',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 14,
                        textAlign: 'left',
                        fontSize: 14.5,
                        fontWeight: 600,
                        color: '#f8fafc',
                      }}
                    >
                      <span>{faq.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        style={{
                          color: isOpen ? '#f5b700' : '#94a3b8',
                          flexShrink: 0,
                          display: 'flex',
                        }}
                      >
                        <ChevronDown size={18} />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p
                            style={{
                              padding: '0 18px 16px',
                              fontSize: 13.8,
                              color: '#cbd5e1',
                              lineHeight: 1.65,
                            }}
                          >
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenHelp}
              style={{
                marginTop: 22,
                alignSelf: 'flex-start',
                background: 'transparent',
                border: 'none',
                padding: 0,
                color: '#ffd042',
                fontSize: 14,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                cursor: 'pointer',
              }}
            >
              View all help topics
              <ArrowRight size={15} />
            </button>
          </motion.div>

          {/* Feedback Card */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            style={{
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              y: feedbackParallaxY,
            }}
          >
            <span className="eyebrow-subtle" style={{ alignSelf: 'flex-start', marginBottom: 14 }}>
              Feedback
            </span>
            <h2
              className="display-font"
              style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em' }}
            >
              Send us feedback
            </h2>
            <p style={{ fontSize: 14.5, color: '#94a3b8', marginTop: 6, marginBottom: 24 }}>
              Tell us what happened or what you&apos;d like improved in the next build.
            </p>

            <AnimatePresence mode="wait">
              {feedbackSent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '44px 20px',
                    borderRadius: 18,
                    background: 'rgba(34, 197, 94, 0.08)',
                    border: '1px solid rgba(34, 197, 94, 0.28)',
                  }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: '#22c55e',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16,
                      boxShadow: '0 0 28px rgba(34,197,94,0.45)',
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                      <motion.path
                        d="M5 12.5L10 17.5L19 7"
                        stroke="#052e16"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 0.18, duration: 0.45 }}
                      />
                    </svg>
                  </motion.div>
                  <h3 className="display-font" style={{ fontSize: 20, fontWeight: 700 }}>
                    Thanks for your feedback!
                  </h3>
                  <p style={{ fontSize: 14, color: '#cbd5e1', marginTop: 6, maxWidth: 300 }}>
                    Your note has been recorded for the FareTurn preview team.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: 22 }}
                    onClick={() => setFeedbackSent(false)}
                  >
                    Send another note
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  noValidate
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}
                >
                  <div>
                    <label
                      htmlFor="fb-topic"
                      style={{
                        display: 'block',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#cbd5e1',
                        marginBottom: 7,
                      }}
                    >
                      Topic
                    </label>
                    <select
                      id="fb-topic"
                      className={`form-field ${errors.topic ? 'form-field--error' : ''}`}
                      value={topic}
                      onChange={(e) => {
                        setTopic(e.target.value);
                        if (errors.topic) setErrors((prev) => ({ ...prev, topic: '' }));
                      }}
                    >
                      <option value="">Choose a topic...</option>
                      <option value="bug">Bug report</option>
                      <option value="feature">Feature request</option>
                      <option value="payment">Payment / UPI question</option>
                      <option value="general">General feedback</option>
                    </select>
                    {errors.topic && (
                      <div style={{ fontSize: 12, color: '#f87171', marginTop: 5 }}>
                        {errors.topic}
                      </div>
                    )}
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 7,
                      }}
                    >
                      <label
                        htmlFor="fb-message"
                        style={{ fontSize: 13, fontWeight: 600, color: '#cbd5e1' }}
                      >
                        Your message
                      </label>
                      <span
                        className="mono tabular"
                        style={{
                          fontSize: 11.5,
                          color: message.length > 1500 ? '#f87171' : '#64748b',
                        }}
                      >
                        {message.length}/1500
                      </span>
                    </div>
                    <textarea
                      id="fb-message"
                      rows={4}
                      className={`form-field ${errors.message ? 'form-field--error' : ''}`}
                      placeholder="Tell us what happened or what you'd like improved (10 – 1,500 characters)"
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                      }}
                      style={{ resize: 'vertical', minHeight: 112 }}
                    />
                    {errors.message && (
                      <div style={{ fontSize: 12, color: '#f87171', marginTop: 5 }}>
                        {errors.message}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="fb-email"
                      style={{
                        display: 'block',
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#cbd5e1',
                        marginBottom: 7,
                      }}
                    >
                      Email <span style={{ color: '#64748b', fontWeight: 400 }}>(optional)</span>
                    </label>
                    <input
                      id="fb-email"
                      type="email"
                      className={`form-field ${errors.email ? 'form-field--error' : ''}`}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                    />
                    {errors.email && (
                      <div style={{ fontSize: 12, color: '#f87171', marginTop: 5 }}>
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', marginTop: 'auto' }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Send size={16} />
                    Send feedback
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
