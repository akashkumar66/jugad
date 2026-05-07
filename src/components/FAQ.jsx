import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'What exactly is Oxxy?',
    a: 'Oxxy is India\'s insider healthcare savings network. We give you access to pre-negotiated rates at 10,000+ hospitals, labs, and pharmacies — the same discounts that doctors, hospital staff, and connected insiders quietly enjoy. Now available to every Indian family.'
  },
  {
    q: 'Does it work if I already have cancer?',
    a: 'Yes! Unlike insurance, Oxxy has no waiting period and no pre-existing disease exclusions. Whether you were diagnosed yesterday or 5 years ago, you can enroll and start saving from Day 1.'
  },
  {
    q: 'Is this insurance? What\'s the difference?',
    a: 'No — this is NOT insurance. Insurance reimburses you AFTER you pay (and often rejects claims). Oxxy gives you an upfront discount at the hospital counter — you pay less immediately. No claims. No paperwork. Instant savings.'
  },
  {
    q: 'How much can I actually save?',
    a: 'Most families save between ₹80,000 to ₹3.5 lakhs per year depending on treatment. The average saving across our network is 40% on oncology bills. Your exact savings depend on treatment type, hospital, and city.'
  },
  {
    q: 'Which hospitals accept this?',
    a: 'We have 10,000+ hospitals across 1,500+ cities in India, including top cancer centres like Tata Memorial, Apollo, AIIMS-affiliated networks, and thousands of regional oncology centres. You can check the network list after enrollment.'
  },
  {
    q: 'Is there a medical test required to join?',
    a: 'Absolutely not. No medical test, no health screening, no waiting period, no age limit. You can enroll in 5 minutes online and start using your membership the same day.'
  },
  {
    q: 'What if I don\'t get savings? Is there a refund?',
    a: 'We\'re confident you\'ll save far more than the plan cost. However, if you\'re not satisfied, we offer a transparent refund policy. Contact our support team and we\'ll evaluate your case within 48 hours.'
  },
  {
    q: 'Does it cover only cancer or other diseases too?',
    a: 'Primarily focused on cancer support, but the network discounts apply to ALL medical bills — diabetes, cardiac, orthopaedic, general medicine, dental, derma, and more. It\'s truly all-inclusive.'
  },
];

const FAQItem = ({ faq, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      viewport={{ once: true }}
      style={{
        background: '#fff', borderRadius: '1rem',
        border: `1.5px solid ${open ? '#22c55e' : '#f3f4f6'}`,
        overflow: 'hidden', transition: 'border-color 0.3s'
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        id={`faq-${index}`}
        style={{
          width: '100%', padding: '1.25rem 1.5rem',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '1rem', textAlign: 'left'
        }}
      >
        <span style={{
          fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.97rem',
          color: open ? '#16a34a' : '#111827', transition: 'color 0.3s'
        }}>
          {faq.q}
        </span>
        <div style={{
          width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
          background: open ? '#22c55e' : '#f3f4f6',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s'
        }}>
          <ChevronDown
            size={16}
            color={open ? '#fff' : '#9ca3af'}
            style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}
          />
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{
              padding: '0 1.5rem 1.25rem',
              fontSize: '0.92rem', color: '#4b5563', lineHeight: 1.7
            }}>
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  return (
    <section id="faq" className="section-pad bg-tint">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <HelpCircle size={14} />
            Got Questions?
          </div>
          <h2 className="section-title">Frequently Asked <span className="gradient-text">Questions</span></h2>
          <div className="divider" />
        </motion.div>

        <div style={{ maxWidth: 780, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Still have questions?</p>
          <a
            href="tel:+918800000000"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              fontFamily: 'Poppins', fontWeight: 700, color: '#22c55e',
              textDecoration: 'none', fontSize: '1rem',
              border: '2px solid #22c55e', padding: '0.7rem 1.5rem', borderRadius: '999px',
              transition: 'all 0.2s'
            }}
          >
            📞 Call Our Advisor Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
