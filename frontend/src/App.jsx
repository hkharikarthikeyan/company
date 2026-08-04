import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Terminal, Globe, BookOpen, ShieldCheck,
  ArrowRight, ChevronRight, ChevronLeft,
  Zap, Award, Layers, MessageSquare
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BannerVideo from './components/BannerVideo';
import AnimatedSection, { AnimatedGrid } from './components/AnimatedSection';

const SERVICES_PREVIEW = [
  {
    id: 'projects',
    icon: <Terminal size={26} />,
    title: 'Custom Projects',
    shortDesc: 'College & university projects, industry-level business systems, and cutting-edge AI automation solutions.',
  },
  {
    id: 'web',
    icon: <Globe size={26} />,
    title: 'Web & App Development',
    shortDesc: 'Responsive websites, e-commerce platforms, XERO integrations, SEO, and cloud hosting with maps.',
  },
  {
    id: 'research',
    icon: <BookOpen size={26} />,
    title: 'Research Support',
    shortDesc: 'IEEE base papers, PPT design, full project documentation writing, and publication guidance.',
  },
  {
    id: 'system',
    icon: <ShieldCheck size={26} />,
    title: 'System Support',
    shortDesc: 'OS installations, IT troubleshooting, hardware consultancy, and 24/7 emergency tech assistance.',
  },
];

const TESTIMONIALS = [
  {
    quote: 'ARZIN AI transformed our outdated inventory management into a sleek web platform. Our efficiency spiked by 40% in just two months.',
    author: 'Elena Rostov',
    role: 'COO, Zenith Distribution',
  },
  {
    quote: 'The AI email automations they built saved our support staff over 20 hours a week. Exceptional quality and responsive support.',
    author: 'Marcus Chen',
    role: 'Founder, Streamline Logistics',
  },
  {
    quote: 'Their team guided me through the entire IEEE paper research process and delivered robust Python code. Highly recommended.',
    author: 'Dr. Sandeep Patel',
    role: 'Research Head, Tech University',
  },
];

const FAQS = [
  {
    question: "What is ARZIN AI's development methodology?",
    answer: 'We employ an agile, collaborative framework — starting with discovery, followed by rapid iterative builds with weekly updates. You are always in the loop.',
  },
  {
    question: 'Do you provide source code and project documentation?',
    answer: 'Yes, full source code ownership is transferred to you upon completion. For academic projects, we provide complete publication-ready documentation.',
  },
  {
    question: 'Can you integrate third-party APIs like XERO or Google Maps?',
    answer: 'Absolutely. We specialize in API integrations — connecting your platform to XERO, Stripe, map interfaces, authentication setups, and cloud hosting.',
  },
  {
    question: 'How does the AI automation support work?',
    answer: 'We audit your workflows to identify repetitive tasks, build automated AI actions using LLMs/scripts, and connect them to real-time databases for continuous operation.',
  },
];

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [faqOpen, setFaqOpen] = useState(null);

  const nextT = () => setCurrentTestimonial((p) => (p + 1) % TESTIMONIALS.length);
  const prevT = () => setCurrentTestimonial((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-radial"></div>
      <Navbar />

      {/* ——— Hero ——— */}
      <section id="home" className="hero">
        <BannerVideo />
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <span className="hero-tag-pulse"></span>
              Intelligent IT Solutions
            </div>
            <h1 className="hero-title">
              We build <span className="text-gradient">intelligent systems</span> for the digital age.
            </h1>
            <p className="hero-description">
              ARZIN AI delivers premium web engineering, bespoke software, AI automation workflows, and research architectures — designed to scale from day one.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="cta-button">Start a Project <ArrowRight size={18} /></Link>
              <Link to="/services" className="secondary-button">Explore Services</Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle-gradient"></div>
            <div className="hero-mockup">
              <div className="mockup-header">
                <span className="mockup-dot active"></span>
                <span className="mockup-dot"></span>
                <span className="mockup-dot"></span>
              </div>
              <div className="mockup-body">
                <div className="mockup-line short"></div>
                <div className="mockup-code-block">
                  <span className="mockup-code-highlight">const</span> company = <span className="mockup-code-highlight">"ARZIN AI"</span>;<br />
                  <span className="mockup-code-highlight">const</span> mission = <span className="mockup-code-highlight">"Deploying Excellence"</span>;<br />
                  console.log(mission);
                </div>
                <div className="mockup-line medium"></div>
                <div className="mockup-line"></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Status: Active</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--secondary)' }}>● Online</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— About & Stats ——— */}
      <section id="about" className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">About ARZIN AI</span>
            <h2 className="section-title">Designed for Performance & Scale</h2>
            <p className="section-subtitle">We bridge creative design with robust engineering, delivering premium systems built for the modern web.</p>
          </AnimatedSection>

          <AnimatedGrid className="stats-grid">
            {[
              { n: '10+', l: 'Projects Completed' },
              { n: '97.9%', l: 'System Uptime' },
              { n: '24/7', l: 'System Support' },
              { n: '5+', l: 'AI Automation Flows' },
            ].map((s, i) => (
              <div key={i} className="glass-card stat-card">
                <div className="stat-number text-gradient">{s.n}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* ——— Services Preview ——— */}
      <section id="services" className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Core Services</span>
            <h2 className="section-title">Expertise You Can Depend On</h2>
            <p className="section-subtitle">From college templates to enterprise AI automation — explore our specialized service pipelines.</p>
          </AnimatedSection>

          <AnimatedGrid className="services-grid">
            {SERVICES_PREVIEW.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="glass-card service-card"
                style={{ textDecoration: 'none' }}
              >
                <div className="service-icon-wrapper">{service.icon}</div>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-description">{service.shortDesc}</p>
                <span className="service-card-link">
                  View Full Details <ChevronRight size={16} />
                </span>
              </Link>
            ))}
          </AnimatedGrid>

          <AnimatedSection style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/services" className="cta-button">
              View All Services <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ——— Why Us ——— */}
      <section className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Why ARZIN AI</span>
            <h2 className="section-title">A Higher Standard of Development</h2>
            <p className="section-subtitle">We don't settle for templates. Every system is custom-engineered for maximum performance and conversion.</p>
          </AnimatedSection>

          <AnimatedGrid className="why-us-grid">
            {[
              { icon: <Zap size={22} />, title: 'Obsessive Quality', desc: 'We write clean, semantic code optimized for sub-second load times and high visual fidelity.' },
              { icon: <Award size={22} />, title: 'Tailored Strategy', desc: 'We architect systems that fit your workflow, integrating directly with your database and API models.' },
              { icon: <Layers size={22} />, title: 'Agile Execution', desc: 'Deploy quickly and scale reliably, with active communication throughout the full development cycle.' },
            ].map((w, i) => (
              <div key={i} className="glass-card why-card">
                <div className="why-icon">{w.icon}</div>
                <h3 className="why-title">{w.title}</h3>
                <p className="why-description">{w.desc}</p>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* ——— Work Process ——— */}
      <section className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Our Process</span>
            <h2 className="section-title">From Concept to Reality</h2>
            <p className="section-subtitle">How we convert your raw ideas into high-performing, interactive software systems.</p>
          </AnimatedSection>

          <div className="process-timeline">
            {[
              { n: 1, title: 'Discovery & Strategy', desc: 'We analyze your specifications, sketch wireframes, and choose the ideal technology architecture for your project.' },
              { n: 2, title: 'Custom Engineering', desc: 'Our pipeline begins — responsive interfaces, backend routes, database schemas, and API integrations built from scratch.' },
              { n: 3, title: 'Quality Assurance', desc: 'Rigorous testing across viewports, inputs, performance metrics, and code quality standards.' },
              { n: 4, title: 'Deployment & Handoff', desc: 'We configure SSL, set up hosting, and deliver the final codebase with comprehensive documentation.' },
            ].map((step, idx) => (
              <div key={idx} className="process-step">
                <div className="process-node">{step.n}</div>
                <div className="glass-card process-content">
                  <span className="process-badge">Step 0{step.n}</span>
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-description">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Tech Stack ——— */}
      <section className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Tech Stack</span>
            <h2 className="section-title">Our Technical Ecosystem</h2>
            <p className="section-subtitle">We leverage modern, battle-tested tools to build robust and scalable applications.</p>
          </AnimatedSection>

          <div className="tech-container">
            {[
              { title: 'Frontend', items: ['React', 'Vite', 'Vanilla CSS', 'Lucide Icons', 'Responsive Grid'] },
              { title: 'Backend & Database', items: ['Python', 'Flask API', 'Supabase DB', 'PostgreSQL', 'SQL Schemas'] },
              { title: 'Integrations & Tools', items: ['XERO API', 'SSL Installation', 'Map APIs', 'SEO / GEO Setup', 'Git & GitHub'] },
            ].map((row, i) => (
              <div key={i} className="tech-row">
                <h3 className="tech-row-title">{row.title}</h3>
                <div className="tech-grid">
                  {row.items.map((t, j) => <span key={j} className="tech-badge">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Recent Work Preview ——— */}
      <section id="work" className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Featured Work</span>
            <h2 className="section-title">Recent Engagements</h2>
            <p className="section-subtitle">A snapshot of projects we've delivered across AI, Web, and Industry domains.</p>
          </AnimatedSection>

          <AnimatedGrid className="projects-grid">
            {[
              { title: 'SaaS CRM Platform', tags: ['React', 'Flask', 'Supabase'], desc: 'Custom CRM with pipelines, automated email alerts, and lead tracking.' },
              { title: 'Real-time AI Chatbot', tags: ['LLM', 'Python', 'Vector DB'], desc: 'Support chatbot trained on internal docs to answer queries instantly.' },
              { title: 'E-Commerce Suite', tags: ['React', 'Stripe', 'Node'], desc: 'High-performance store with cart, Stripe checkout, and admin dashboard.' },
            ].map((p, i) => (
              <div key={i} className="glass-card project-card">
                <div className="project-tags">{p.tags.map((t, j) => <span key={j} className="project-tag">{t}</span>)}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-description">{p.desc}</p>
                <Link to="/contact" className="project-link">Inquire About This <ArrowRight size={15} /></Link>
              </div>
            ))}
          </AnimatedGrid>

          <AnimatedSection style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/work" className="secondary-button">View All Work <ArrowRight size={18} /></Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ——— Testimonials ——— */}
      <section className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Client Feedback</span>
            <h2 className="section-title">Trusted By Developers & Business Owners</h2>
          </AnimatedSection>

          <div className="testimonials-wrapper">
            <div className="glass-card testimonial-slide">
              <MessageSquare size={36} style={{ color: 'var(--secondary)', margin: '0 auto 1.5rem', display: 'block' }} />
              <p className="testimonial-quote">"{TESTIMONIALS[currentTestimonial].quote}"</p>
              <div className="testimonial-author-wrapper">
                <span className="testimonial-author">{TESTIMONIALS[currentTestimonial].author}</span>
                <span className="testimonial-role">{TESTIMONIALS[currentTestimonial].role}</span>
              </div>
            </div>
            <div className="carousel-nav">
              <button className="carousel-btn" onClick={prevT} aria-label="Previous">
                <ChevronLeft size={20} />
              </button>
              <button className="carousel-btn" onClick={nextT} aria-label="Next">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section id="faq" className="section-tight">
        <div className="container">
          <AnimatedSection className="section-header">
            <span className="section-tag">Common Inquiries</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </AnimatedSection>

          <div className="faq-list">
            {FAQS.map((faq, idx) => (
              <div key={idx} className={`glass-card faq-item ${faqOpen === idx ? 'open' : ''}`}>
                <button className="faq-question-btn" onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}>
                  {faq.question}
                  <Zap size={18} className="faq-icon" />
                </button>
                <div className="faq-answer"><p>{faq.answer}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Contact CTA ——— */}
      <section id="contact" className="section-tight">
        <div className="container">
          <AnimatedSection animation="scale-in">
            <div className="service-cta-banner">
              <h2 className="service-cta-title">Ready to Start Your Project?</h2>
              <p className="service-cta-desc">Submit your brief and we'll get back with a detailed proposal within 24 hours.</p>
              <Link to="/contact" className="cta-button-white">
                Get in Touch <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </>
  );
}
