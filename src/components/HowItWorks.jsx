import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Stethoscope, TrendingDown } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: <CreditCard size={32} color="#22c55e" />,
    title: 'Choose Your Plan',
    desc: 'Pick the plan that fits your family. No medical test. No paperwork. Enroll in 5 minutes.',
    highlight: '5 min setup',
  },
  {
    step: '02',
    icon: <Stethoscope size={32} color="#22c55e" />,
    title: 'Get Insider Access',
    desc: 'Receive your digital membership card. Walk into any network hospital and show it to get insider rates.',
    highlight: 'Instant activation',
  },
  {
    step: '03',
    icon: <TrendingDown size={32} color="#22c55e" />,
    title: 'Save on Every Bill',
    desc: 'Upto 40% discount on chemo, radiology, scans, surgery, medicines — unlimited times.',
    highlight: 'Upto 40% off',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-pad bg-light">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="badge" style={{ marginBottom: '1rem' }}>Simple Process</div>
          <h2 className="section-title">Start Saving in <span className="gradient-text">3 Simple Steps</span></h2>
          <div className="divider" />
          <p style={{ color: '#4b5563', maxWidth: 520, margin: '0 auto', fontSize: '1rem' }}>
            Healthcare savings should be simple. With Oxxy, it's easier than ordering food online.
          </p>
        </motion.div>

        {/* Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem', position: 'relative' }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute', top: 48, left: '16%', right: '16%', height: 2,
            background: 'linear-gradient(90deg,#22c55e,#86efac)',
            zIndex: 0
          }} className="step-line" />

          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.18, duration: 0.6 }}
              viewport={{ once: true }}
              className="card"
              style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}
            >
              {/* Step Number */}
              <div style={{
                width: 56, height: 56, background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.25rem',
                boxShadow: '0 6px 20px rgba(34,197,94,0.35)',
                fontFamily: 'Poppins', fontWeight: 900, fontSize: '1rem', color: '#fff'
              }}>
                {s.step}
              </div>

              {/* Icon */}
              <div style={{
                width: 52, height: 52, background: '#f0fdf4', borderRadius: '1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.25rem'
              }}>
                {s.icon}
              </div>

              <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.1rem', color: '#111827', marginBottom: '0.6rem' }}>
                {s.title}
              </h3>
              <p style={{ color: '#4b5563', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                {s.desc}
              </p>

              {/* Highlight pill */}
              <span style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg,#dcfce7,#bbf7d0)',
                color: '#15803d', fontWeight: 700, fontSize: '0.78rem',
                padding: '0.3rem 0.9rem', borderRadius: '999px'
              }}>
                {s.highlight}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <button
            className="btn-primary"
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ fontSize: '1.05rem', padding: '1rem 2.5rem' }}
            id="hiw-cta"
          >
            Get My Insider Access ›
          </button>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div:nth-child(2) { grid-template-columns: 1fr !important; }
          .step-line { display: none; }
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;
