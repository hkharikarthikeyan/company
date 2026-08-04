import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageBanner from '../components/PageBanner';
import AnimatedSection, { AnimatedGrid } from '../components/AnimatedSection';

const ALL_PROJECTS = [
  {
    title: 'SaaS CRM Platform',
    category: 'industry',
    categoryLabel: 'Industry',
    desc: 'Custom CRM built with sales pipelines, automated email alerts, and advanced lead tracking for B2B businesses.',
    tags: ['React', 'Flask', 'Supabase', 'PostgreSQL'],
  },
  {
    title: 'E-Commerce Suite',
    category: 'web',
    categoryLabel: 'Web & App',
    desc: 'High-performance store with customized shopping cart, Stripe checkout, and admin dashboard.',
    tags: ['React', 'Node.js', 'Stripe API', 'CSS'],
  },
  {
    title: 'Real-time AI Chatbot',
    category: 'ai',
    categoryLabel: 'AI',
    desc: 'Customer support chatbot trained on internal documentation to answer queries with real-time database connections.',
    tags: ['Python', 'LLM', 'Vector DB', 'Flask'],
  },
  {
    title: 'Predictive ML Model',
    category: 'college',
    categoryLabel: 'College',
    desc: 'Academic machine learning project exploring classification and regression with full IEEE-format documentation.',
    tags: ['Python', 'TensorFlow', 'Sklearn', 'IEEE'],
  },
  {
    title: 'Automated Invoice Auditing',
    category: 'industry',
    categoryLabel: 'Industry',
    desc: 'XERO integration that checks invoices against purchase records using optical character recognition.',
    tags: ['Flask', 'XERO API', 'OCR', 'Python'],
  },
  {
    title: 'AI Email Automation',
    category: 'ai',
    categoryLabel: 'AI',
    desc: 'Intelligent email responder that classifies incoming mail intents and auto-generates contextual replies.',
    tags: ['Python', 'OpenAI API', 'Gmail API', 'Flask'],
  },
  {
    title: 'Hospital Management System',
    category: 'industry',
    categoryLabel: 'Industry',
    desc: 'Full-stack hospital management including patient records, billing, appointments, and doctor scheduling.',
    tags: ['React', 'Flask', 'Supabase', 'PDF Gen'],
  },
  {
    title: 'SEO-Optimized Portfolio',
    category: 'web',
    categoryLabel: 'Web & App',
    desc: 'Fully responsive portfolio with GEO & SEO setup, Google Maps integration, and sub-1s load times.',
    tags: ['HTML5', 'Vanilla CSS', 'Vite', 'Leaflet'],
  },
  {
    title: 'Deep Learning Image Classifier',
    category: 'college',
    categoryLabel: 'College',
    desc: 'Image classification model using CNN architecture with data augmentation and 95%+ validation accuracy.',
    tags: ['Python', 'Keras', 'NumPy', 'Matplotlib'],
  },
];

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'web', label: 'Web & App' },
  { key: 'industry', label: 'Industry' },
  { key: 'ai', label: 'AI' },
  { key: 'college', label: 'College' },
];

export default function WorkPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filtered = selectedFilter === 'all'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-radial"></div>
      <Navbar />

      {/* Banner */}
      <PageBanner>
          <span className="section-tag page-banner-tag">Our Portfolio</span>
          <h1 className="page-banner-title">
            Work That <span className="text-gradient">Speaks for Itself</span>
          </h1>
          <p className="page-banner-description">
            A collection of custom-built projects across AI, Web Development, Enterprise Systems, and Academic Research.
          </p>

          <div className="work-hero-stats">
            <div className="work-stat">
              <div className="work-stat-number text-gradient">50+</div>
              <div className="work-stat-label">Projects Completed</div>
            </div>
            <div className="work-stat">
              <div className="work-stat-number text-gradient">4</div>
              <div className="work-stat-label">Service Domains</div>
            </div>
            <div className="work-stat">
              <div className="work-stat-number text-gradient">99%</div>
              <div className="work-stat-label">Client Satisfaction</div>
            </div>
            <div className="work-stat">
              <div className="work-stat-number text-gradient">15+</div>
              <div className="work-stat-label">AI Workflows Built</div>
            </div>
          </div>
      </PageBanner>

      {/* Filter + Grid */}
      <section style={{ padding: '5rem 0 6rem' }}>
        <div className="container">
          <div className="project-filters">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-btn ${selectedFilter === f.key ? 'active' : ''}`}
                onClick={() => setSelectedFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="work-grid">
            {filtered.map((project, idx) => (
              <AnimatedSection key={idx} animation="fade-up" style={{ transitionDelay: `${idx * 0.1}s` }}>
              <div key={idx} className="glass-card work-card">
                <div className="work-card-top">
                  <span className="work-category-badge">{project.categoryLabel}</span>
                  <ArrowUpRight size={18} className="work-card-arrow" />
                </div>
                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-description">{project.desc}</p>
                <div className="work-tags">
                  {project.tags.map((t, i) => (
                    <span key={i} className="work-tag">{t}</span>
                  ))}
                </div>
              </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingTop: 0, paddingBottom: '5rem' }}>
        <div className="container">
          <div className="service-cta-banner">
            <h2 className="service-cta-title">Have a Project in Mind?</h2>
            <p className="service-cta-desc">Let's build something great together. We'll turn your idea into a production-ready system.</p>
            <Link to="/contact" className="cta-button-white">
              Start a Project →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
