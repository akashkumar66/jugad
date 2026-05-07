import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, TrendingDown, Users, Sparkles } from 'lucide-react';

const Hero = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = 58;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      className="bg-hero-gradient section-pad"
      style={{ paddingTop: '6rem', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>

          {/* LEFT — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge" style={{ marginBottom: '1.25rem' }}>
              <Sparkles size={14} />
              India's Insider Healthcare Network
            </div>

            <h1 className="hero-title" style={{ marginBottom: '1rem', color: '#111827' }}>
              ₹5 Lakh Bill.{' '}
              <span className="gradient-text">₹2 Lakh Paid.</span>
              <br /> How?
            </h1>

            <p style={{
              fontSize: '1.2rem', color: '#4b5563', marginBottom: '2rem',
              lineHeight: 1.7, fontWeight: 500
            }}>
              Because some people have <strong style={{ color: '#111827' }}>connections.</strong>
              <br />Now <span style={{ color: '#22c55e', fontWeight: 700 }}>you do too.</span>
            </p>

            {/* Mini Stats */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
              {[
                { label: 'Families Saved', value: '2L+' },
                { label: 'Avg. Savings', value: '₹1.2L' },
                { label: 'Network Cities', value: '1500+' },
              ].map(stat => (
                <div key={stat.label}>
                  <p style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '1.5rem', color: '#111827' }}>{stat.value}</p>
                  <p style={{ fontSize: '0.8rem', color: '#9ca3af', fontWeight: 600 }}>{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={() => scrollTo('pricing')} id="hero-cta-main">
                Unlock My Savings <ArrowRight size={18} />
              </button>
              <button className="btn-secondary" onClick={() => scrollTo('how-it-works')} id="hero-cta-secondary">
                See How It Works
              </button>
            </div>

            {/* Trust Strip */}
            <div style={{ marginTop: '1.75rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              {[
                { icon: <ShieldCheck size={16} />, text: 'No Insurance Needed' },
                { icon: <TrendingDown size={16} />, text: 'Upto 40% Savings' },
                { icon: <Users size={16} />, text: '2Cr+ Families' },
              ].map(t => (
                <div key={t.text} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#16a34a', fontSize: '0.82rem', fontWeight: 600 }}>
                  {t.icon} {t.text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative' }}
          >
            {/* Big Bill Card */}
            <div className="card" style={{
              background: '#fff', padding: '2.5rem',
              borderRadius: '2rem', boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
            }}>
              <p style={{ fontFamily: 'Poppins', fontWeight: 700, color: '#9ca3af', fontSize: '0.85rem', marginBottom: '0.5rem', letterSpacing: '0.1em' }}>
                HOSPITAL BILL
              </p>

              {/* Before */}
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: 700, marginBottom: '0.25rem' }}>WITHOUT OXXY</p>
                <p style={{
                  fontFamily: 'Poppins', fontWeight: 900, fontSize: '2.75rem',
                  color: '#ef4444', textDecoration: 'line-through', opacity: 0.7
                }}>₹5,00,000</p>
              </div>

              {/* Arrow */}
              <div style={{ textAlign: 'center', margin: '0.75rem 0' }}>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 40, height: 40, background: '#f0fdf4', borderRadius: '50%'
                }}>
                  <TrendingDown size={20} color="#22c55e" />
                </div>
              </div>

              {/* After */}
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '0.8rem', color: '#22c55e', fontWeight: 700, marginBottom: '0.25rem' }}>WITH OXXY</p>
                <p style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: '3rem', color: '#22c55e' }}>₹2,10,000</p>
              </div>

              {/* Savings Badge */}
              <div style={{
                background: 'linear-gradient(135deg,#22c55e,#16a34a)',
                color: '#fff', borderRadius: '1rem', padding: '0.75rem 1.25rem',
                textAlign: 'center'
              }}>
                <p style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: '1.1rem' }}>
                  You Saved ₹2,90,000 🎉
                </p>
                <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>That's {count}% back in your pocket</p>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              style={{
                position: 'absolute', top: '-1.5rem', right: '-1rem',
                background: '#fff', padding: '0.75rem 1rem', borderRadius: '1rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}
            >
              <div style={{ fontSize: '1.25rem' }}>🔥</div>
              <div>
                <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.85rem', color: '#111827' }}>Insider Access</p>
                <p style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Activated</p>
              </div>
            </motion.div>

            {/* Bottom Float */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              style={{
                position: 'absolute', bottom: '-1.5rem', left: '-1rem',
                background: '#0f172a', padding: '0.75rem 1rem', borderRadius: '1rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}
            >
              <div style={{ fontSize: '1.25rem' }}>✅</div>
              <div>
                <p style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '0.82rem', color: '#fff' }}>No Insurance Required</p>
                <p style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Works from Day 1</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
