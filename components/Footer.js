"use client"
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top grid-bg">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <rect x="2" y="2" width="10" height="10" stroke="#0066ff" strokeWidth="1.5"/>
                  <rect x="16" y="2" width="10" height="10" stroke="#0066ff" strokeWidth="1.5" fill="rgba(0,102,255,0.15)"/>
                  <rect x="2" y="16" width="10" height="10" stroke="#0066ff" strokeWidth="1.5" fill="rgba(0,102,255,0.15)"/>
                  <rect x="16" y="16" width="10" height="10" stroke="#0066ff" strokeWidth="1.5"/>
                  <circle cx="14" cy="14" r="3" fill="#0066ff"/>
                </svg>
                <span className="logo-text">TECH<span>CORE</span></span>
              </div>
              <p className="brand-desc">Professional computer repair & IT services. Trusted by hundreds of businesses and individuals since 2010.</p>
              <div className="socials">
                {['FB','TW','IN','YT'].map(s => (
                  <a key={s} href="#" className="social-btn">{s}</a>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                {['Laptop Repair','Desktop Repair','Data Recovery','Virus Removal','Network Setup','Hardware Upgrade'].map(s => (
                  <li key={s}><Link href="/services">{s}</Link></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                {[['About Us','/about'],['Our Team','/about'],['Services','/services'],['Spare Parts','/spares'],['Gallery','/gallery'],['Contact','/contact']].map(([l,h]) => (
                  <li key={l}><Link href={h}>{l}</Link></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact Info</h4>
              <div className="contact-list">
                <div className="contact-item">
                  <span className="ci-icon">📍</span>
                  <span>123 Tech Street, Silicon Valley, CA 94025</span>
                </div>
                <div className="contact-item">
                  <span className="ci-icon">📞</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <span className="ci-icon">✉️</span>
                  <span>support@techcore.com</span>
                </div>
                <div className="contact-item">
                  <span className="ci-icon">🕐</span>
                  <span>Mon–Sat: 9AM – 7PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span className="copy">© 2024 TechCore Service Center. All rights reserved.</span>
          <div className="footer-tags">
            <span className="tag">ISO Certified</span>
            <span className="tag">Licensed & Insured</span>
          </div>
        </div>
      </div>
      <style jsx>{`
        .footer { background: var(--dark); border-top: 1px solid var(--grey1); }
        .footer-top { padding: 64px 0; }
        .footer-grid { display: grid; grid-template-columns: 1.8fr 1fr 1fr 1.4fr; gap: 48px; }
        .footer-logo { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
        .logo-text { font-family: var(--font-head); font-size: 1.3rem; font-weight: 700; letter-spacing: 0.1em; color: var(--white); }
        .logo-text span { color: var(--blue-bright); }
        .brand-desc { color: var(--grey5); font-size: 0.9rem; line-height: 1.7; margin-bottom: 24px; }
        .socials { display: flex; gap: 8px; }
        .social-btn { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; background: var(--grey1); border: 1px solid var(--grey2); color: var(--grey5); font-family: var(--font-mono); font-size: 10px; transition: all 0.2s; }
        .social-btn:hover { background: var(--blue); color: #fff; border-color: var(--blue); }
        .footer-col h4 { font-family: var(--font-head); font-size: 1rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--white); margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid var(--grey1); }
        .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .footer-col ul li a { color: var(--grey5); font-size: 0.92rem; transition: color 0.2s; }
        .footer-col ul li a:hover { color: var(--blue-bright); padding-left: 6px; }
        .contact-list { display: flex; flex-direction: column; gap: 14px; }
        .contact-item { display: flex; gap: 12px; align-items: flex-start; }
        .ci-icon { font-size: 0.9rem; margin-top: 2px; flex-shrink: 0; }
        .contact-item span:last-child { color: var(--grey5); font-size: 0.9rem; line-height: 1.5; }
        .footer-bottom { padding: 20px 0; border-top: 1px solid var(--grey1); }
        .footer-bottom-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
        .copy { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em; color: var(--grey4); }
        .footer-tags { display: flex; gap: 8px; }
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .footer-grid { grid-template-columns: 1fr; } }
      `}</style>
    </footer>
  );
}
