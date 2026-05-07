import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Amaya Lal',
    age: 38,
    city: 'New Delhi',
    story: "I was diagnosed with breast cancer and thought our savings were finished. Oxxy saved us over ₹2.4 lakhs on chemotherapy alone. I can't thank them enough.",
    saved: '₹2,40,000',
    avatar: '👩',
    stage: 'Stage 2 Breast Cancer',
  },
  {
    name: 'Ravi Mehta',
    age: 54,
    city: 'Hyderabad',
    story: "As an insurance broker I thought I'd seen everything — but a plan that works after cancer detection with no waiting period? Unbelievable. My clients now swear by it.",
    saved: '₹1,80,000',
    avatar: '👨‍💼',
    stage: 'Lung Cancer Support',
  },
  {
    name: 'Sunita Verma',
    age: 62,
    city: 'Noida, UP',
    story: 'My mom had Stage 4 cancer. No insurance would touch her. Oxxy was a lifeline — saved us money on medicines, radiation, everything. My mom is recovering today.',
    saved: '₹3,20,000',
    avatar: '👩‍🦳',
    stage: 'Stage 4 Recovery',
  },
  {
    name: 'Arun Kapoor',
    age: 45,
    city: 'Mumbai',
    story: 'The hospital bill was ₹7 lakhs. With Oxxy we paid ₹4.3 lakhs. That ₹2.7 lakh difference literally saved our daughter\'s education fund.',
    saved: '₹2,70,000',
    avatar: '👨',
    stage: 'Colon Cancer Treatment',
  },
  {
    name: 'Priya Nair',
    age: 33,
    city: 'Bengaluru',
    story: 'I enrolled my parents the same week my dad was diagnosed. Used it the very next day at a top hospital. The staff recognized the card immediately. Saved 38% on the first visit.',
    saved: '₹95,000',
    avatar: '👩',
    stage: 'Oral Cancer, Early Stage',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section id="reviews" className="section-pad bg-dark">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#4ade80', marginBottom: '1rem' }}>
            Real Stories
          </div>
          <h2 className="section-title" style={{ color: '#fff' }}>
            Real Families. <span style={{ color: '#22c55e' }}>Real Savings.</span>
          </h2>
          <div className="divider" />
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: 480, margin: '0 auto' }}>
            Join millions of Indians who got insider access when they needed it most.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
          <AnimatePresence mode="sync">
            {visible.map((t, i) => (
              <motion.div
                key={t.name + current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card"
                style={{ padding: '1.75rem' }}
              >
                {/* Stars */}
                <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1rem' }}>
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={16} color="#fbbf24" fill="#fbbf24" />
                  ))}
                </div>

                {/* Story */}
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  "{t.story}"
                </p>

                {/* Savings badge */}
                <div style={{
                  background: 'rgba(34,197,94,0.2)', border: '1px solid rgba(34,197,94,0.3)',
                  borderRadius: '0.75rem', padding: '0.5rem 1rem', marginBottom: '1.25rem',
                  display: 'inline-block'
                }}>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#4ade80', fontSize: '1rem' }}>
                    Saved {t.saved}
                  </p>
                  <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)' }}>{t.stage}</p>
                </div>

                {/* Avatar */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: 'rgba(34,197,94,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem'
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>
                      {t.name}, {t.age}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>{t.city}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button
            onClick={prev} id="testimonial-prev"
            style={{
              width: 44, height: 44, borderRadius: '50%', border: '2px solid rgba(34,197,94,0.4)',
              background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#22c55e', transition: 'all 0.2s'
            }}
          >
            <ChevronLeft size={20} />
          </button>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: 8, height: 8, borderRadius: '50%', border: 'none', cursor: 'pointer',
                background: i === current ? '#22c55e' : 'rgba(255,255,255,0.25)',
                transition: 'all 0.3s', transform: i === current ? 'scale(1.4)' : 'scale(1)'
              }}
            />
          ))}
          <button
            onClick={next} id="testimonial-next"
            style={{
              width: 44, height: 44, borderRadius: '50%', border: '2px solid rgba(34,197,94,0.4)',
              background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#22c55e', transition: 'all 0.2s'
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div:nth-child(2) { grid-template-columns: 1fr !important; }
          .container > div:nth-child(2) > div:nth-child(2),
          .container > div:nth-child(2) > div:nth-child(3) { display: none; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
