import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Terminal, Globe, BookOpen, ShieldCheck,
  ArrowRight, ChevronLeft, ChevronRight,
  Zap, Award, Layers
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroBg from './components/HeroBg';
import AnimatedSection, { AnimatedGrid } from './components/AnimatedSection';
import { getPublicFeedback, submitFeedback } from './lib/feedbackApi';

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
    quote: 'We expected a 2-week timeline but ARZIN delivered in just 5 days. Completely satisfied with their work — quality, speed, and communication were all top-notch.',
    author: 'Shazusoft Technologies',
    role: 'Technology Company',
    rating: 4,
    badge: 'Business Client',
  },
  {
    quote: 'Complete MVP product delivered with 24/7 support. They reached beyond what we expected. Very supporting and responsive team from ARZIN.',
    author: 'Bluebale',
    role: 'Product Startup',
    rating: 5,
    badge: 'Startup Client',
  },
  {
    quote: 'Based on my requirements they completed my final year project and even added unique ideas that increased the value of my project significantly.',
    author: 'Cyber Security Student',
    role: 'Final Year Project',
    rating: 5,
    badge: 'Academic Client',
  },
  {
    quote: 'End-to-end project delivery with proper guidance and support throughout. They made the entire process smooth and stress-free.',
    author: 'IT Student',
    role: 'Academic Project',
    rating: 5,
    badge: 'Academic Client',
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



function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-picker" role="group" aria-label="Rating">
      {Array.from({ length: 5 }, (_, i) => (
        <button
          key={i} type="button"
          className={`star-pick-btn ${i < (hovered || value) ? 'active' : ''}`}
          onMouseEnter={() => setHovered(i + 1)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(i + 1)}
          aria-label={`${i + 1} star`}
        >★</button>
      ))}
      <span className="star-pick-label">{value ? `${value} / 5` : 'Select rating'}</span>
    </div>
  );
}

function ReviewForm({ onReviewAdded }) {
  const [data, setData] = useState({ name: '', role: '', review: '', rating: 0 });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = data.name.trim();
    const role = data.role.trim();
    const review = data.review.trim();
    if (!name || !review || !data.rating) return;
    setStatus('submitting');
    try {
      await submitFeedback({
        name,
        role: role || 'Client',
        feedback: review,
        rating: data.rating,
      });
    } catch {
      setStatus('error');
      return;
    }
    onReviewAdded({
      author: name,
      role: role || 'Client',
      quote: review,
      rating: data.rating,
      badge: 'Verified Client',
    });
    setStatus('success');
    setData({ name: '', role: '', review: '', rating: 0 });
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <div className="review-form-fields">
        <div className="form-group">
          <label className="form-label">Your Name *</label>
          <input required maxLength={100} className="form-input" placeholder="John Doe"
            value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Company / Role</label>
          <input maxLength={120} className="form-input" placeholder="e.g. Startup Founder, IT Student"
            value={data.role} onChange={e => setData({ ...data, role: e.target.value })} />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Your Review *</label>
          <textarea required maxLength={1000} className="form-textarea" style={{ minHeight: '90px' }}
            placeholder="Share your experience working with ARZIN AI..."
            value={data.review} onChange={e => setData({ ...data, review: e.target.value })} />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Rating *</label>
          <StarPicker value={data.rating} onChange={r => setData({ ...data, rating: r })} />
        </div>
      </div>
      <button type="submit" className="cta-button" disabled={status === 'submitting' || !data.rating}
        style={{ marginTop: '1.5rem' }}>
        {status === 'submitting' ? 'Submitting...' : <>Submit Review <ArrowRight size={16} /></>}
      </button>
      {status === 'success' && <div className="form-status success" style={{ marginTop: '1rem' }}>Thank you! Your feedback is now visible.</div>}
      {status === 'error'   && <div className="form-status error"   style={{ marginTop: '1rem' }}>Something went wrong. Please try again.</div>}
    </form>
  );
}

export default function HomePage() {
  const [faqOpen, setFaqOpen] = useState(null);
  const [reviews, setReviews] = useState(TESTIMONIALS);
  const [selectedReview, setSelectedReview] = useState(null);
  const timelineRef = useRef(null);
  const feedbackDialogRef = useRef(null);
  const testimonialsTrackRef = useRef(null);
  const testimonialsGroupRef = useRef(null);
  const testimonialsOffsetRef = useRef(0);
  const testimonialsHoverRef = useRef(false);
  const testimonialsDragRef = useRef(null);
  const testimonialsDraggingRef = useRef(false);
  const testimonialsManualPauseUntilRef = useRef(0);

  useEffect(() => {
    getPublicFeedback()
      .then((data) => {
        const publicReviews = data
          .filter((item) => item.name)
          .map((item) => ({
            author: item.name,
            role: item.role || 'Client',
            quote: item.feedback,
            rating: item.rating,
            badge: 'Verified Client',
          }));
        setReviews([...TESTIMONIALS, ...publicReviews]);
      })
      .catch((error) => console.error('Unable to load public reviews.', error));
  }, []);

  useEffect(() => {
    const dialog = feedbackDialogRef.current;
    if (!dialog) return;

    if (selectedReview && !dialog.open) dialog.showModal();
    if (!selectedReview && dialog.open) dialog.close();
  }, [selectedReview]);

  useEffect(() => {
    const track = testimonialsTrackRef.current;
    const group = testimonialsGroupRef.current;
    if (!track || !group) return undefined;

    let frameId;
    let previousTime;
    let groupWidth = group.getBoundingClientRect().width;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateGroupWidth = () => {
      groupWidth = group.getBoundingClientRect().width;
      if (groupWidth > 0 && testimonialsOffsetRef.current <= -groupWidth) {
        testimonialsOffsetRef.current %= groupWidth;
      }
      track.style.transform = `translate3d(${testimonialsOffsetRef.current}px, 0, 0)`;
    };

    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updateGroupWidth);
    if (resizeObserver) resizeObserver.observe(group);
    window.addEventListener('resize', updateGroupWidth);

    const animate = (time) => {
      if (
        previousTime !== undefined
        && !testimonialsHoverRef.current
        && !testimonialsDraggingRef.current
        && time >= testimonialsManualPauseUntilRef.current
        && !reducedMotion.matches
        && groupWidth > 0
      ) {
        const elapsed = Math.min(time - previousTime, 50);
        testimonialsOffsetRef.current -= (42 * elapsed) / 1000;
        if (testimonialsOffsetRef.current <= -groupWidth) {
          testimonialsOffsetRef.current += groupWidth;
        }
        track.style.transform = `translate3d(${testimonialsOffsetRef.current}px, 0, 0)`;
      }

      previousTime = time;
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frameId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', updateGroupWidth);
    };
  }, [reviews.length]);

  const normalizeTestimonialsOffset = (offset) => {
    const groupWidth = testimonialsGroupRef.current?.getBoundingClientRect().width || 0;
    if (!groupWidth) return offset;
    const normalized = offset % groupWidth;
    return normalized > 0 ? normalized - groupWidth : normalized;
  };

  const scrollTestimonials = (direction) => {
    const group = testimonialsGroupRef.current;
    const track = testimonialsTrackRef.current;
    if (!group || !track) return;

    const card = group.querySelector('.testimonial-card');
    const gap = Number.parseFloat(window.getComputedStyle(group).columnGap) || 20;
    const step = (card?.getBoundingClientRect().width || 300) + gap;
    testimonialsOffsetRef.current = normalizeTestimonialsOffset(
      testimonialsOffsetRef.current + direction * step,
    );
    track.style.transform = `translate3d(${testimonialsOffsetRef.current}px, 0, 0)`;
    testimonialsManualPauseUntilRef.current = performance.now() + 2500;
  };

  const handleTestimonialsPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    testimonialsDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: testimonialsOffsetRef.current,
      didDrag: false,
    };
  };

  const handleTestimonialsPointerMove = (event) => {
    const drag = testimonialsDragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = event.clientX - drag.startX;
    if (!drag.didDrag && Math.abs(deltaX) < 6) return;
    if (!drag.didDrag) {
      drag.didDrag = true;
      testimonialsDraggingRef.current = true;
      event.currentTarget.classList.add('is-dragging');
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    testimonialsOffsetRef.current = normalizeTestimonialsOffset(
      drag.startOffset + deltaX,
    );
    if (testimonialsTrackRef.current) {
      testimonialsTrackRef.current.style.transform = `translate3d(${testimonialsOffsetRef.current}px, 0, 0)`;
    }
  };

  const handleTestimonialsPointerEnd = (event) => {
    const drag = testimonialsDragRef.current;
    if (drag?.pointerId !== event.pointerId) return;
    testimonialsDragRef.current = null;
    if (drag.didDrag) {
      testimonialsDraggingRef.current = false;
      event.currentTarget.classList.remove('is-dragging');
    }
  };

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const lineObs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { timeline.classList.add('line-visible'); lineObs.disconnect(); } },
      { threshold: 0.1 }
    );
    lineObs.observe(timeline);

    const steps = timeline.querySelectorAll('.process-step');
    const stepObs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('step-visible'); stepObs.unobserve(e.target); } }),
      { threshold: 0.25 }
    );
    steps.forEach(s => stepObs.observe(s));

    return () => { lineObs.disconnect(); stepObs.disconnect(); };
  }, []);

return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-radial"></div>
      <Navbar />

      {/* ——— Hero ——— */}
      <section id="home" className="hero">
        <HeroBg />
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
              ARZIN AI delivers premium web engineering, bespoke software, AI automation workflows, and research architectures designed to scale from day one.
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

          <div className="process-timeline" ref={timelineRef}>
            {[
              { n: 1, title: 'Planning', desc: 'We define your goals, create a clear strategy, map possible outcomes, and align on scope before a single line of code is written.' },
              { n: 2, title: 'Architecture', desc: 'System design, UI/UX wireframes, data models, and full workflow diagrams are finalized to blueprint the entire build.' },
              { n: 3, title: 'Build', desc: 'We engineer your MVP and full product — frontend, backend, database, and integrations — built clean from scratch.' },
              { n: 4, title: 'Testing', desc: 'Every feature is tested against your requirements — functionality, edge cases, performance, and cross-device compatibility.' },
              { n: 5, title: 'Validation', desc: 'You review the product end-to-end. We incorporate your feedback and confirm all deliverables meet the agreed specifications.' },
              { n: 6, title: 'Deployment', desc: 'Two rounds of pre-launch testing, then we push to production — CI/CD pipeline, environment configs, and final QA sign-off.' },
              { n: 7, title: 'Product Goes Live', desc: 'SSL certificate, domain setup, hosting configuration, and map/API integrations activated. Your product is live and monitored.' },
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
            <p className="section-subtitle">Real results from real clients — businesses, startups, and students who trusted ARZIN AI.</p>
          </AnimatedSection>

          <div className="testimonials-controls" role="group" aria-label="Feedback scrolling controls">
            <button
              className="testimonials-control-button"
              type="button"
              aria-label="Scroll feedback left"
              onClick={() => scrollTestimonials(-1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              className="testimonials-control-button"
              type="button"
              aria-label="Scroll feedback right"
              onClick={() => scrollTestimonials(1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          <div
            className="testimonials-marquee"
            role="region"
            aria-label="Client feedback"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') {
                event.preventDefault();
                scrollTestimonials(-1);
              } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                scrollTestimonials(1);
              }
            }}
            onFocus={() => { testimonialsHoverRef.current = true; }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) testimonialsHoverRef.current = false;
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') testimonialsHoverRef.current = true;
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') testimonialsHoverRef.current = false;
            }}
            onPointerDown={handleTestimonialsPointerDown}
            onPointerMove={handleTestimonialsPointerMove}
            onPointerUp={handleTestimonialsPointerEnd}
            onPointerCancel={handleTestimonialsPointerEnd}
            onLostPointerCapture={handleTestimonialsPointerEnd}
          >
            <div className="testimonials-track" ref={testimonialsTrackRef}>
              {Array.from({ length: 2 }, (_, groupIndex) => (
                <div
                  className="testimonials-track-group"
                  key={groupIndex}
                  ref={groupIndex === 0 ? testimonialsGroupRef : null}
                  aria-hidden={groupIndex > 0}
                >
                  {Array.from({ length: 4 }, (_, repeatIndex) => (
                    <div className="testimonials-repeat" key={repeatIndex} aria-hidden={repeatIndex > 0}>
                      {reviews.map((review, reviewIndex) => (
                        <article className="glass-card testimonial-card" key={`${reviewIndex}-${review.author}`}>
                          <div className="testimonial-card-top">
                            <div
                              className="testimonial-stars"
                              role="img"
                              aria-label={`${review.rating} out of 5 stars`}
                            >
                              {Array.from({ length: 5 }, (_, starIndex) => (
                                <span key={starIndex} aria-hidden="true" className={`star ${starIndex < review.rating ? 'filled' : ''}`}>★</span>
                              ))}
                            </div>
                          </div>
                          <p className="testimonial-card-quote">“{review.quote}”</p>
                          <div className="testimonial-card-author">
                            <div className="testimonial-author-name">{review.author || 'Anonymous User'}</div>
                            <button
                              className="testimonial-view-button"
                              type="button"
                              onClick={() => setSelectedReview(review)}
                              aria-label={`View full feedback from ${review.author || 'Anonymous User'}`}
                            >
                              View
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <dialog
            className="feedback-view-dialog"
            ref={feedbackDialogRef}
            aria-labelledby="feedback-dialog-title"
            onClose={() => setSelectedReview(null)}
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedReview(null);
            }}
          >
            {selectedReview && (
              <>
                <div className="feedback-dialog-header">
                  <h3 className="feedback-dialog-title" id="feedback-dialog-title">Full feedback</h3>
                  <button
                    className="testimonial-view-button"
                    type="button"
                    onClick={() => setSelectedReview(null)}
                  >
                    Close
                  </button>
                </div>
                <div className="testimonial-stars" role="img" aria-label={`${selectedReview.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <span key={starIndex} aria-hidden="true" className={`star ${starIndex < selectedReview.rating ? 'filled' : ''}`}>★</span>
                  ))}
                </div>
                <p className="feedback-dialog-message">“{selectedReview.quote}”</p>
                <p className="feedback-dialog-author">{selectedReview.author || 'Anonymous User'}</p>
              </>
            )}
          </dialog>

          {/* Leave a Review */}
          <AnimatedSection animation="fade-up" style={{ marginTop: '4rem' }}>
            <div className="review-form-wrapper glass-card">
              <div className="review-form-header">
                <h3 className="review-form-title">Share Your Experience</h3>
                <p className="review-form-sub">Worked with us? We'd love to hear your feedback.</p>
              </div>
              <ReviewForm onReviewAdded={review => setReviews(prev => [...prev, review])} />
            </div>
          </AnimatedSection>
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
