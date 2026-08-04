import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Terminal, Globe, BookOpen, ShieldCheck,
  CheckCircle, ArrowRight, ChevronRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageBanner from '../components/PageBanner';
import AnimatedSection, { AnimatedGrid } from '../components/AnimatedSection';

const SERVICES = [
  {
    id: 'projects',
    icon: <Terminal size={28} />,
    title: 'Custom Projects',
    subtitle: 'End-to-end engineered software for colleges, industries, and AI-driven businesses.',
    categories: [
      {
        name: 'College Level',
        items: [
          'Python Projects (Advanced scripts, data analysis)',
          'Mini Projects (Quick prototypes, logic building)',
          'Major Projects (End-to-end full stack execution)',
          'Machine Learning – Model training, predictions, classification',
          'Deep Learning – Neural networks, image & speech processing',
          'Java Projects (Enterprise desktop & web applications)',
          'With or without full project documentation',
          'IoT (Internet of Things) integration modules',
        ],
      },
      {
        name: 'Industry & Business Support',
        items: [
          'CRM – Customer Relationship Management portals',
          'Inventory Management Systems',
          'Attendance Tracking & Management Software',
          'School & Academic Management Systems',
          'Billing & Invoicing Softwares',
          'Hospital Management Systems',
          'Professional Portfolios & Corporate Landing pages',
          'Business Enquiry & Lead capture management tools',
        ],
      },
      {
        name: 'AI Level Solutions',
        items: [
          'AI Automation & Workflow design',
          'Email Automation – Auto-responders, intent analyzers',
          'Document Automation – Parsing, key info extraction',
          'AI Tools & Custom Tech Support',
          'Intelligent Chatbots with Realtime Data integration',
        ],
      },
    ],
  },
  {
    id: 'web',
    icon: <Globe size={28} />,
    title: 'Web & App Development',
    subtitle: 'Aesthetic, conversion-focused, and highly optimized web applications built to scale your brand.',
    categories: [
      {
        name: 'Development Services',
        items: [
          'Business Landing Pages & Corporate Websites',
          'E-Commerce platforms with cart management & payments',
          'Financial & accounting integrations (XERO Accounting)',
          'Security protocols & SSL Installation',
          'SEO, AEO (Answer Engine Optimization) & GEO Setup',
          'Fully responsive layouts with performance optimization',
          'Interactive Portfolio websites',
          'Cloud Hosting setup with integrated Map APIs (Google Maps, Leaflet)',
        ],
      },
    ],
  },
  {
    id: 'research',
    icon: <BookOpen size={28} />,
    title: 'Research Support',
    subtitle: 'Comprehensive academic research guidance, paper formatting, and publication strategy for IEEE & journals.',
    categories: [
      {
        name: 'Academic Services',
        items: [
          'IEEE Base Paper analysis & code replication',
          'Professional PPT presentation layout and structure design',
          'Project Documentation – Comprehensive paper writing support',
          'Publication guidance in indexed journals',
        ],
      },
    ],
  },
  {
    id: 'system',
    icon: <ShieldCheck size={28} />,
    title: 'System Support',
    subtitle: 'Reliable system diagnostics, hardware support, OS installations, and general IT maintenance.',
    categories: [
      {
        name: 'Technical Assistance',
        items: [
          'OS Installations, updates, and optimization',
          'IT troubleshooting and system diagnostics',
          'Hardware upgrades & repair consultancy',
          'Security auditing & software configuration',
          'Password resets & account recovery',
          'Driver installations & system cleanup',
        ],
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-radial"></div>
      <Navbar />

      {/* Banner */}
      <PageBanner>
          <span className="section-tag page-banner-tag">What We Offer</span>
          <h1 className="page-banner-title">
            Services Built for <span className="text-gradient">Real Results</span>
          </h1>
          <p className="page-banner-description">
            From college-level projects to enterprise AI automation — we deliver custom, scalable, and high-quality solutions across every domain.
          </p>
      </PageBanner>

      {/* Service Sections */}
      {SERVICES.map((service) => (
        <section key={service.id} id={service.id} className="service-detail-section section-tight">
          <div className="container">
            <AnimatedSection animation="fade-left" className="service-detail-header">
              <div className="service-detail-icon">{service.icon}</div>
              <div>
                <h2 className="service-detail-section-title">{service.title}</h2>
                <p className="service-detail-subtitle">{service.subtitle}</p>
              </div>
            </AnimatedSection>

            {service.categories.map((cat, idx) => (
              <AnimatedSection key={idx} animation="fade-up" style={{ transitionDelay: `${idx * 0.12}s` }}>
              <div key={idx} className="glass-card service-subcategory-card">
                <h3 className="service-subcategory-title">{cat.name}</h3>
                <div className="service-items-grid">
                  {cat.items.map((item, i) => (
                    <div key={i} className="service-item">
                      <CheckCircle size={16} className="service-item-icon" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      ))}

      {/* CTA Banner */}
      <section className="section-tight" id="contact">
        <div className="container">
          <div className="service-cta-banner">
            <h2 className="service-cta-title">Ready to Start Your Project?</h2>
            <p className="service-cta-desc">Tell us what you need and we'll build a custom solution tailored to your goals and budget.</p>
            <Link to="/contact" className="cta-button-white">
              Request a Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
