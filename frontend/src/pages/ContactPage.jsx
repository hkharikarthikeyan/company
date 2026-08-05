import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageBanner from '../components/PageBanner';

const SHEET_WEBHOOK = 'https://script.google.com/macros/s/AKfycbz8JiH_g3RbE3uegXukGYOhoqpv3AKrYb3NyEqe7TxLz6hkmBF8ub4RTBIilyuCJ2Z5/exec';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', service: 'projects', message: ''
  });
  const [formStatus, setFormStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, val]) => form.append(key, val));

      await fetch(SHEET_WEBHOOK, {
        method: 'POST',
        mode: 'no-cors',
        body: form,
      });
      setFormStatus('success');
      setStatusMessage('Thank you! Your enquiry has been received. We will respond within 24 hours.');
      setFormData({ name: '', email: '', phone: '', company: '', service: 'projects', message: '' });
    } catch (err) {
      setFormStatus('error');
      setStatusMessage('Something went wrong. Please try again or contact us directly.');
    }
  };

  return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-radial"></div>
      <Navbar />

      <PageBanner>
          <span className="section-tag page-banner-tag">Contact Us</span>
          <h1 className="page-banner-title">
            Let's Build Something <span className="text-gradient">Together</span>
          </h1>
          <p className="page-banner-description">
            Submit your project brief and our team will analyse your requirements and get back with a detailed quote within 24 hours.
          </p>
      </PageBanner>

      <section style={{ padding: '5rem 0 6rem' }}>
        <div className="container contact-grid">
          <div className="contact-info">
            <div>
              <h2 className="contact-info-title">We'd love to hear about your project.</h2>
              <p className="contact-info-description">Whether it's a complex enterprise system or a simple college project — we're here to help at every step.</p>
            </div>

            <div className="contact-details">
              <div className="contact-detail-item">
                <Mail size={20} className="contact-detail-icon" />
                <div>
                  <h4 className="contact-detail-text-title">Email Us</h4>
                  <p className="contact-detail-text-desc">arzinaitech@gmail.com</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <Phone size={20} className="contact-detail-icon" />
                <div>
                  <h4 className="contact-detail-text-title">Call Support</h4>
                  <p className="contact-detail-text-desc">
                    <a href="tel:+91959781792" className="footer-link">+91 95974 81792</a>
                  </p>

                  <p className="contact-detail-text-desc" style={{ marginTop: '0.35rem' }}>
                    <a href="tel:+919092505788" className="footer-link">+91 90925 05788</a>
                  </p>
                  <p className="contact-detail-text-desc" style={{ marginTop: '0.35rem' }}>
                    <a href="tel:+918838674685" className="footer-link">+91 88386 74685</a>
                  </p>
                </div>
              </div>
              <div className="contact-detail-item">
                <MapPin size={20} className="contact-detail-icon" />
                <div>
                  <h4 className="contact-detail-text-title">Location</h4>
                  <p className="contact-detail-text-desc">Tech Hub, Sector-V, Kolkata, India</p>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <p style={{ fontWeight: 600, color: 'var(--text-highlight)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)', fontSize: '0.97rem' }}>
                Support Hours
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>Mon – Sat: 09:00 AM – 08:00 PM</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.35rem' }}>Emergency: 24/7 Active Response</p>
            </div>
          </div>

          <div className="glass-card contact-form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="form-name" className="form-label">Full Name *</label>
                  <input type="text" id="form-name" required className="form-input" placeholder="John Doe"
                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="form-email" className="form-label">Email Address *</label>
                  <input type="email" id="form-email" required className="form-input" placeholder="john@example.com"
                    value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="form-phone" className="form-label">Phone Number</label>
                  <input type="tel" id="form-phone" className="form-input" placeholder="+91 XXXXX XXXXX"
                    value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label htmlFor="form-company" className="form-label">Company / Institution</label>
                  <input type="text" id="form-company" className="form-input" placeholder="Your Company"
                    value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="form-service" className="form-label">Service Requested</label>
                  <select id="form-service" className="form-select" value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}>
                    <option value="projects">Custom Projects (College / Industry / AI)</option>
                    <option value="web">Web & App Development</option>
                    <option value="research">Research & Publication Support</option>
                    <option value="system">System & Technical Support</option>
                  </select>
                </div>
                <div className="form-group full-width">
                  <label htmlFor="form-message" className="form-label">Project Brief *</label>
                  <textarea id="form-message" required className="form-textarea" placeholder="Briefly describe your requirements, timeline, and any specific features..."
                    value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
                </div>
              </div>

              <button type="submit" className="cta-button" style={{ width: '100%', justifyContent: 'center' }}
                disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? 'Submitting...' : <>Submit Request <ArrowRight size={18} /></>}
              </button>

              {formStatus === 'success' && <div className="form-status success">{statusMessage}</div>}
              {formStatus === 'error' && <div className="form-status error">{statusMessage}</div>}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
