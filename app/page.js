import Link from 'next/link';
import styles from './page.module.css';

const services = [
  { icon: '💻', title: 'Laptop Repair', desc: 'Screen replacement, keyboard repair, motherboard diagnosis, charging issues, and full system overhauls.' },
  { icon: '🖥️', title: 'Desktop Repair', desc: 'Hardware diagnostics, component replacement, power supply issues, and complete PC assembly.' },
  { icon: '💾', title: 'Data Recovery', desc: 'Recover lost files from crashed drives, SSDs, USB drives, and damaged storage media.' },
  { icon: '🛡️', title: 'Virus Removal', desc: 'Complete malware elimination, security hardening, and system optimization for peak performance.' },
  { icon: '🌐', title: 'Network Setup', desc: 'Wi-Fi configuration, LAN setup, router installation, and troubleshooting for homes and offices.' },
  { icon: '⚡', title: 'Hardware Upgrades', desc: 'RAM upgrades, SSD installation, GPU replacement, and cooling system improvements.' },
];

const stats = [
  { num: '12+', label: 'Years Experience' },
  { num: '8500+', label: 'Devices Repaired' },
  { num: '98%', label: 'Customer Satisfaction' },
  { num: '24hr', label: 'Quick Turnaround' },
];

const whyUs = [
  { icon: '🔧', title: 'Certified Technicians', desc: 'Our engineers hold certifications from major OEMs and undergo continuous training.' },
  { icon: '✅', title: '90-Day Warranty', desc: 'All repairs come with a 90-day service warranty. We stand behind our work.' },
  { icon: '🔒', title: 'Data Privacy', desc: 'Your data is yours. We follow strict privacy protocols during every repair.' },
  { icon: '🚀', title: 'Fast Turnaround', desc: 'Most repairs completed within 24–48 hours. Express service available.' },
  { icon: '💰', title: 'Transparent Pricing', desc: 'No hidden charges. Free diagnosis, upfront quotes before any work begins.' },
  { icon: '📦', title: 'Genuine Parts', desc: 'We use only original or OEM-grade spare parts for all replacements.' },
];

const testimonials = [
  { name: 'Rajesh Kumar', role: 'Business Owner', text: 'TechCore recovered all my critical business data from a crashed hard drive. Professional, fast, and fair pricing. Highly recommended!' },
  { name: 'Priya Nair', role: 'College Student', text: 'My laptop screen was shattered right before exams. TechCore replaced it within 6 hours. Lifesavers! The quality is perfect.' },
  { name: 'Anand Subramanian', role: 'Graphic Designer', text: 'Upgraded my workstation with a new GPU and SSD. The performance boost is incredible. Clean workmanship and great advice.' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGrid} />
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroLeft}>
            <div className={`badge ${styles.heroBadge}`}>🟢 Open Today · Coimbatore</div>
            <h1 className={styles.heroTitle}>
              Expert Computer<br />
              <span className={`glow-blue ${styles.heroTitleBlue}`}>Repair & IT</span><br />
              Solutions
            </h1>
            <p className={styles.heroDesc}>
              Professional diagnostics, repairs, and upgrades for laptops, desktops, servers, and all computing devices. Serving Coimbatore since 2012.
            </p>
            <div className={styles.heroCta}>
              <Link href="/contact" className="btn btn-primary">Book a Repair</Link>
              <Link href="/services" className="btn btn-outline">Our Services</Link>
            </div>
            <div className={styles.heroStats}>
              {stats.map(s => (
                <div key={s.label} className={styles.heroStat}>
                  <span className={styles.heroStatNum}>{s.num}</span>
                  <span className={styles.heroStatLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.heroVisual}>
              <div className={styles.circleOuter} />
              <div className={styles.circleInner} />
              <div className={styles.heroIcon}>
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10" y="20" width="100" height="65" rx="4" stroke="#0080ff" strokeWidth="2" fill="rgba(0,80,200,0.1)"/>
                  <rect x="18" y="28" width="84" height="49" rx="2" fill="rgba(0,128,255,0.08)" stroke="#003366" strokeWidth="1"/>
                  <line x1="30" y1="40" x2="55" y2="40" stroke="#0080ff" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="30" y1="48" x2="75" y2="48" stroke="#003366" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="30" y1="56" x2="65" y2="56" stroke="#003366" strokeWidth="1.5" strokeLinecap="round"/>
                  <line x1="30" y1="64" x2="50" y2="64" stroke="#003366" strokeWidth="1.5" strokeLinecap="round"/>
                  <rect x="75" y="38" width="22" height="14" rx="2" fill="rgba(0,128,255,0.2)" stroke="#0080ff" strokeWidth="1"/>
                  <circle cx="86" cy="45" r="4" fill="#0080ff" opacity="0.6"/>
                  <rect x="75" y="58" width="22" height="10" rx="2" fill="rgba(0,170,255,0.1)" stroke="#00aaff" strokeWidth="1"/>
                  <polyline points="78,63 82,60 86,64 90,58 94,61" stroke="#00aaff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="45" y="85" width="30" height="6" rx="1" fill="rgba(0,80,200,0.3)" stroke="#0080ff" strokeWidth="1"/>
                  <rect x="30" y="91" width="60" height="3" rx="1" fill="#1e1e28"/>
                  <circle cx="60" cy="108" r="8" fill="none" stroke="#0080ff" strokeWidth="1.5"/>
                  <line x1="52" y1="108" x2="68" y2="108" stroke="#0080ff" strokeWidth="1"/>
                </svg>
              </div>
              <div className={`${styles.floatChip} ${styles.chip1}`}>
                <span>✓</span> Certified
              </div>
              <div className={`${styles.floatChip} ${styles.chip2}`}>
                <span>⚡</span> 24hr Service
              </div>
              <div className={`${styles.floatChip} ${styles.chip3}`}>
                <span>🔒</span> Warranty
              </div>
            </div>
          </div>
        </div>
        <div className={styles.scrollIndicator}>
          <span>Scroll</span>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* SERVICES */}
      <section className={`section grid-bg ${styles.servicesSec}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Our <span>Services</span></h2>
            <div className="divider" />
            <p className="section-desc">
              From emergency repairs to planned upgrades, TechCore delivers expert solutions with manufacturer-grade precision.
            </p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((s, i) => (
              <div key={s.title} className={styles.serviceCard} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={styles.serviceCardIcon}>{s.icon}</div>
                <h3 className={styles.serviceCardTitle}>{s.title}</h3>
                <p className={styles.serviceCardDesc}>{s.desc}</p>
                <Link href="/services" className={styles.serviceCardLink}>
                  Learn more →
                </Link>
                <div className={styles.serviceCardGlow} />
              </div>
            ))}
          </div>
          <div className={styles.seeAll}>
            <Link href="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className={`section ${styles.whySec}`}>
        <div className={styles.whyBg} />
        <div className="container">
          <div className={styles.whyGrid}>
            <div className={styles.whyLeft}>
              <p className="section-label">Why TechCore</p>
              <h2 className="section-title">The <span>Difference</span><br />You'll Feel</h2>
              <div className="divider" />
              <p className="section-desc">
                We don't just fix devices — we build lasting relationships through trust, transparency, and technical excellence. Here's what sets us apart.
              </p>
              <div className={styles.whyCerts}>
                <div className={styles.certBadge}>
                  <div className={styles.certIcon}>🏅</div>
                  <div>
                    <strong>ISO Certified</strong>
                    <span>Quality Management</span>
                  </div>
                </div>
                <div className={styles.certBadge}>
                  <div className={styles.certIcon}>🔧</div>
                  <div>
                    <strong>OEM Partner</strong>
                    <span>Genuine Parts Supplier</span>
                  </div>
                </div>
              </div>
              <Link href="/about" className="btn btn-primary">Learn About Us</Link>
            </div>
            <div className={styles.whyRight}>
              {whyUs.map((w) => (
                <div key={w.title} className={styles.whyItem}>
                  <div className={styles.whyItemIcon}>{w.icon}</div>
                  <div>
                    <h4 className={styles.whyItemTitle}>{w.title}</h4>
                    <p className={styles.whyItemDesc}>{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className={styles.statsBanner}>
        <div className={styles.statsLine} />
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map(s => (
              <div key={s.label} className={styles.statItem}>
                <span className="stat-number">{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.statsLine} />
      </section>

      {/* TESTIMONIALS */}
      <section className={`section ${styles.testSec}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="section-label">Customer Stories</p>
            <h2 className="section-title">What Our <span>Clients</span> Say</h2>
            <div className="divider" />
          </div>
          <div className={styles.testGrid}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={styles.testCard}>
                <div className={styles.testQuote}>"</div>
                <p className={styles.testText}>{t.text}</p>
                <div className={styles.testAuthor}>
                  <div className={styles.testAvatar}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <strong className={styles.testName}>{t.name}</strong>
                    <span className={styles.testRole}>{t.role}</span>
                  </div>
                  <div className={styles.testStars}>★★★★★</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaBannerBg} />
        <div className="container">
          <div className={styles.ctaContent}>
            <div>
              <h2 className={styles.ctaTitle}>Ready to Fix Your Device?</h2>
              <p className={styles.ctaDesc}>Free diagnosis • Same-day quotes • 90-day warranty</p>
            </div>
            <div className={styles.ctaBtns}>
              <Link href="/contact" className="btn btn-primary">Book Appointment</Link>
              <a href="tel:+919876543210" className="btn btn-outline">Call Now</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
