'use client';
import { useState } from 'react';
import styles from './contact.module.css';

const services = [
  'Laptop Repair', 'Desktop Repair', 'Data Recovery', 'Virus Removal',
  'Network Setup', 'Hardware Upgrade', 'OS Installation', 'Spare Parts',
  'AMC / Corporate', 'Other'
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', device: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1 className="section-title">Contact <span>Us</span></h1>
          <div className="divider" />
          <p className="section-desc">
            Book a repair, request a quote, or just ask us a question. Our team responds within 2 hours during business hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>

            {/* LEFT: Info */}
            <div className={styles.infoCol}>
              <div className={styles.infoBlock}>
                <h2 className={styles.infoTitle}>Visit Our Center</h2>
                <div className="divider" />
                <p className={styles.infoText}>
                  Walk in anytime during business hours. No appointment needed for drop-off. Free diagnosis on all devices.
                </p>
              </div>

              <div className={styles.contactCards}>
                <div className={styles.contactCard}>
                  <div className={styles.ccIcon}>📍</div>
                  <div>
                    <h4 className={styles.ccTitle}>Address</h4>
                    <p className={styles.ccText}>42, Tech Park Road, Peelamedu<br />Coimbatore – 641004<br />Tamil Nadu, India</p>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.ccIcon}>📞</div>
                  <div>
                    <h4 className={styles.ccTitle}>Phone</h4>
                    <p className={styles.ccText}>
                      <a href="tel:+919876543210">+91 98765 43210</a><br />
                      <a href="tel:+914222345678">0422 – 234 5678</a>
                    </p>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.ccIcon}>✉️</div>
                  <div>
                    <h4 className={styles.ccTitle}>Email</h4>
                    <p className={styles.ccText}>
                      <a href="mailto:support@techcore.in">support@techcore.in</a><br />
                      <a href="mailto:sales@techcore.in">sales@techcore.in</a>
                    </p>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.ccIcon}>⏰</div>
                  <div>
                    <h4 className={styles.ccTitle}>Business Hours</h4>
                    <p className={styles.ccText}>
                      Mon – Sat: 9:00 AM – 7:00 PM<br />
                      Sunday: 10:00 AM – 3:00 PM<br />
                      <span className={styles.openNow}>● Open Now</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className={styles.mapBox}>
                <div className={styles.mapPlaceholder}>
                  <div className={styles.mapGrid} />
                  <div className={styles.mapPin}>
                    <div className={styles.mapPinDot} />
                    <div className={styles.mapPinLabel}>TechCore Service Center</div>
                  </div>
                  <div className={styles.mapOverlay}>
                    <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <div className={styles.formCol}>
              <div className={styles.formBox}>
                <div className={styles.formHeader}>
                  <h2 className={styles.formTitle}>Book a Repair / Get Quote</h2>
                  <p className={styles.formSubtitle}>Fill in the details below and we'll get back to you within 2 hours.</p>
                </div>

                {submitted ? (
                  <div className={styles.successMsg}>
                    <div className={styles.successIcon}>✓</div>
                    <h3>Request Submitted!</h3>
                    <p>Thank you, <strong>{form.name}</strong>. Our team will contact you at <strong>{form.phone}</strong> within 2 hours.</p>
                    <button className="btn btn-primary" onClick={() => setSubmitted(false)} style={{ marginTop: '1.5rem' }}>
                      Submit Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className={styles.form}>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={handle}
                          required
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+91 XXXXX XXXXX"
                          value={form.phone}
                          onChange={handle}
                          required
                          className={styles.input}
                        />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handle}
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Service Required *</label>
                        <select name="service" value={form.service} onChange={handle} required className={styles.select}>
                          <option value="">Select a service...</option>
                          {services.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Device / Brand / Model</label>
                        <input
                          type="text"
                          name="device"
                          placeholder="e.g. HP Pavilion 15, Dell XPS 13"
                          value={form.device}
                          onChange={handle}
                          className={styles.input}
                        />
                      </div>
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Describe the Issue *</label>
                      <textarea
                        name="message"
                        placeholder="Describe the problem in detail — symptoms, when it started, any error messages..."
                        value={form.message}
                        onChange={handle}
                        required
                        rows={5}
                        className={styles.textarea}
                      />
                    </div>

                    <div className={styles.formFooter}>
                      <div className={styles.formNote}>
                        <span>🔒</span> Your information is secure and never shared.
                      </div>
                      <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                        Submit Request →
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Quick Contact */}
              <div className={styles.quickContact}>
                <p className={styles.quickTitle}>Prefer to call or WhatsApp?</p>
                <div className={styles.quickBtns}>
                  <a href="tel:+919876543210" className={`btn btn-outline ${styles.quickBtn}`}>📞 Call Now</a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${styles.quickBtn}`}>💬 WhatsApp</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`section grid-bg ${styles.faqSec}`}>
        <div className="container">
          <div className={styles.faqHead}>
            <p className="section-label">FAQ</p>
            <h2 className="section-title">Common <span>Questions</span></h2>
            <div className="divider" />
          </div>
          <div className={styles.faqGrid}>
            {[
              { q: 'How long does a typical repair take?', a: 'Most repairs are completed within 24–48 hours. Screen replacements and OS installations can often be done same-day. Data recovery and motherboard repairs may take 2–5 days.' },
              { q: 'Do you provide a warranty on repairs?', a: 'Yes — all our repairs come with a 90-day service warranty. If the same issue recurs within 90 days, we fix it at no charge.' },
              { q: 'Is the diagnosis really free?', a: 'Absolutely. We diagnose your device for free and provide a detailed quote. You only pay if you approve the repair.' },
              { q: 'Do you use original spare parts?', a: 'We use genuine OEM parts wherever possible. For select repairs, we offer high-quality compatible parts at lower cost — always disclosed upfront.' },
              { q: 'Can you repair Apple MacBooks?', a: 'Yes, we handle MacBook Air and MacBook Pro repairs including screen replacement, keyboard, battery, and component-level logic board repair.' },
              { q: 'Do you offer doorstep pickup?', a: 'Yes, we offer free doorstep pickup and delivery within Coimbatore city limits for repairs above ₹1,000.' },
            ].map((faq) => (
              <div key={faq.q} className={styles.faqItem}>
                <h4 className={styles.faqQ}>{faq.q}</h4>
                <p className={styles.faqA}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
