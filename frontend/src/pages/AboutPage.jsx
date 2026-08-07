import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageBanner from '../components/PageBanner';
import AnimatedSection, { AnimatedGrid } from '../components/AnimatedSection';

const CORE_VALUES = [
  { emoji: '🤝', title: 'Trust', desc: 'We build lasting relationships through honesty, accountability, and consistent delivery.' },
  { emoji: '🔍', title: 'Transparency', desc: 'We communicate openly, provide clear timelines, and ensure our clients always know the status of their projects.' },
  { emoji: '🤝', title: 'Collaboration', desc: "We work as an extension of our clients' teams, valuing ideas, feedback, and shared success." },
  { emoji: '⏱', title: 'Time Commitment', desc: 'We respect deadlines, manage projects efficiently, and deliver quality solutions on time.' },
  { emoji: '🚀', title: 'Innovation', desc: 'We embrace modern technologies, AI, and automation to create future-ready business solutions.' },
  { emoji: '💡', title: 'Customer Success', desc: 'Our success is measured by the growth and achievements of our clients.' },
  { emoji: '📈', title: 'Continuous Improvement', desc: 'We continuously learn, improve, and optimize our solutions to help businesses stay ahead.' },
];

export default function AboutPage() {
  return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-radial"></div>
      <Navbar />

      <PageBanner>
        <span className="section-tag page-banner-tag">Who We Are</span>
        <h1 className="page-banner-title">
          From <span className="text-gradient">Origin to Evolution.</span>
        </h1>
        <p className="page-banner-description">
          ARZIN AI, your A-Z technology partner, guiding every idea & we don't just build solutions, we take every idea on its full journey, from origin to evolution.
        </p>
        <div className="about-location">
          <MapPin size={14} />
          Chennai, Tamil Nadu, India
        </div>
      </PageBanner>

      {/* ——— Vision & Mission ——— */}
      <section className="section-tight" style={{ paddingTop: '4rem' }}>
        <div className="container">
          <AnimatedGrid className="about-vm-grid">
            <div className="glass-card about-vm-card">
              <div className="about-vm-icon">🎯</div>
              <span className="section-tag" style={{ marginBottom: '1rem' }}>Our Vision</span>
              <h2 className="about-vm-title">Where We're Headed</h2>
              <p className="about-vm-text">
                A-Z in technology. End-to-end in innovation. ARZIN AI-from origin to evolution.
              </p>
              <p className="about-vm-subtext">
                We aim to build scalable, innovative, and affordable business solutions that empower organizations to grow — while supporting them throughout their entire digital transformation journey.
              </p>
            </div>

            <div className="glass-card about-vm-card about-vm-card--mission">
              <div className="about-vm-icon">🧭</div>
              <span className="section-tag" style={{ marginBottom: '1rem' }}>Our Mission</span>
              <h2 className="about-vm-title">What Drives Us</h2>
              <p className="about-vm-text">
                From origin to evolution, ARZIN AI powers projects, workflows, and R&D across every stage of innovation.
              </p>
              <p className="about-vm-subtext">
                At ARZIN AI, we don't just build solutions, we take every idea on its full journey, from origin to evolution. Our mission is to guide, build, and support businesses at every stage with trust, transparency, and long-term commitmentWe take ownership of our clients' success as if it were our own.
              </p>
            </div>
          </AnimatedGrid>
        </div>
      </section>

      {/* ——— Core Values ——— */}
      <section className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">What We Stand For</span>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              Every decision we make, every line of code we write, and every client relationship we build is guided by these principles.
            </p>
          </AnimatedSection>

          <AnimatedGrid className="about-values-grid">
            {CORE_VALUES.map((v, i) => (
              <div key={i} className="glass-card about-value-card">
                <span className="about-value-emoji">{v.emoji}</span>
                <h3 className="about-value-title">{v.title}</h3>
                <p className="about-value-desc">{v.desc}</p>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* ——— Brand Promise ——— */}
      <section className="section-tight" style={{ paddingBottom: '5rem' }}>
        <div className="container">
          <AnimatedSection animation="scale-in">
            <div className="about-promise-banner">
              <span className="about-promise-label">Our Brand Promise</span>
              <h2 className="about-promise-headline">
                From Origin to Evolution,<br />
                <span className="text-gradient">We Stay With You.</span>
              </h2>
              <p className="about-promise-sub">
                ARZIN AI: Where every project begins at origin and evolves into innovation. Your A-Z technology partner at every milestone.
              </p>
              <Link to="/contact" className="cta-button-white">
                Start Your Journey <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
