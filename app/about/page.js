import Link from 'next/link';
import styles from './about.module.css';

const team = [
  { name: 'Karthik Selvam', role: 'Founder & Lead Engineer', exp: '14 yrs', skills: ['Hardware', 'Data Recovery', 'Networking'], initial: 'K' },
  { name: 'Deepa Krishnan', role: 'Senior Technician', exp: '9 yrs', skills: ['Laptop Repair', 'OS Setup', 'Virus Removal'], initial: 'D' },
  { name: 'Arjun Patel', role: 'Network Specialist', exp: '7 yrs', skills: ['LAN/WAN', 'Servers', 'Security'], initial: 'A' },
  { name: 'Meena Suresh', role: 'Customer Relations Manager', exp: '6 yrs', skills: ['Client Support', 'AMC', 'Coordination'], initial: 'M' },
];

const milestones = [
  { year: '2012', event: 'TechCore founded in Coimbatore with a small 2-person team' },
  { year: '2015', event: 'Expanded to full-service center with 8 technicians' },
  { year: '2018', event: 'Became authorized service partner for multiple OEM brands' },
  { year: '2020', event: 'Launched AMC packages for corporate clients across Tamil Nadu' },
  { year: '2022', event: 'ISO 9001:2015 certification for quality management systems' },
  { year: '2024', event: 'Surpassed 8,500+ successful repairs and 500+ corporate clients' },
];

export default function About() {
  return (
    <>
      <section className={`page-hero grid-bg ${styles.hero}`}>
        <div className="container">
          <p className="section-label">Our Story</p>
          <h1 className={`section-title ${styles.heroTitle}`}>
            About <span>TechCore</span>
          </h1>
          <div className="divider" />
          <p className={`section-desc ${styles.heroDesc}`}>
            Founded in 2012, TechCore has grown from a two-person repair shop into Coimbatore's most trusted computer service center — built on skill, integrity, and a relentless commitment to customer satisfaction.
          </p>
        </div>
        <div className={styles.heroDeco} />
      </section>

      {/* MISSION + VISION */}
      <section className={`section ${styles.mvSec}`}>
        <div className="container">
          <div className={styles.mvGrid}>
            <div className={styles.mvCard}>
              <div className={styles.mvIcon}>🎯</div>
              <h3 className={styles.mvTitle}>Our Mission</h3>
              <p className={styles.mvText}>
                To deliver reliable, transparent, and affordable technology repair and support services that empower individuals and businesses to stay productive in an increasingly digital world.
              </p>
            </div>
            <div className={styles.mvCard}>
              <div className={styles.mvIcon}>🔭</div>
              <h3 className={styles.mvTitle}>Our Vision</h3>
              <p className={styles.mvText}>
                To be the most trusted name in computer services across South India — a company where every technician is a craftsman and every client becomes a lifelong partner.
              </p>
            </div>
            <div className={styles.mvCard}>
              <div className={styles.mvIcon}>💡</div>
              <h3 className={styles.mvTitle}>Our Values</h3>
              <p className={styles.mvText}>
                Honesty in diagnosis. Precision in execution. Respect for your time and data. We believe that world-class service should be accessible to everyone — not just enterprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className={`section ${styles.storySec}`}>
        <div className={styles.storyBg} />
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyLeft}>
              <p className="section-label">Our Journey</p>
              <h2 className="section-title">From Garage<br /><span>To Glory</span></h2>
              <div className="divider" />
              <p className={styles.storyText}>
                TechCore started in 2012 when founder Karthik Selvam — armed with a toolkit and a vision — began repairing computers from a small space in Peelamedu. Word spread quickly: honest quotes, clean repairs, and devices that actually worked longer after servicing.
              </p>
              <p className={styles.storyText}>
                Today, TechCore employs 15+ certified technicians, serves over 500 corporate clients on AMC contracts, and handles everything from consumer laptops to enterprise server infrastructure. The same values that drove that first repair still drive every job we take on.
              </p>
              <div className={styles.storyStats}>
                <div className={styles.storyStat}>
                  <span className="stat-number">15+</span>
                  <span>Expert Staff</span>
                </div>
                <div className={styles.storyStat}>
                  <span className="stat-number">500+</span>
                  <span>Corporate Clients</span>
                </div>
                <div className={styles.storyStat}>
                  <span className="stat-number">12+</span>
                  <span>Years Serving</span>
                </div>
              </div>
            </div>
            <div className={styles.storyRight}>
              <div className={styles.timeline}>
                {milestones.map((m, i) => (
                  <div key={m.year} className={styles.timelineItem}>
                    <div className={styles.timelineYear}>{m.year}</div>
                    <div className={styles.timelineDot} />
                    <div className={styles.timelineContent}>{m.event}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className={`section grid-bg ${styles.teamSec}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="section-label">The People</p>
            <h2 className="section-title">Meet Our <span>Team</span></h2>
            <div className="divider" />
            <p className="section-desc">Every technician on our team is certified, experienced, and genuinely passionate about solving tech problems.</p>
          </div>
          <div className={styles.teamGrid}>
            {team.map(m => (
              <div key={m.name} className={styles.teamCard}>
                <div className={styles.teamAvatar}>{m.initial}</div>
                <div className={styles.teamInfo}>
                  <h3 className={styles.teamName}>{m.name}</h3>
                  <p className={styles.teamRole}>{m.role}</p>
                  <p className={styles.teamExp}>Experience: <span>{m.exp}</span></p>
                  <div className={styles.teamSkills}>
                    {m.skills.map(s => <span key={s} className={styles.teamSkill}>{s}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className={`section-sm ${styles.certSec}`}>
        <div className="container">
          <p className="section-label" style={{ marginBottom: '2rem' }}>Credentials</p>
          <div className={styles.certGrid}>
            {['ISO 9001:2015', 'OEM Authorized', 'CompTIA A+', 'Microsoft Partner', 'NASSCOM Member', 'HP Service Center'].map(c => (
              <div key={c} className={styles.certCard}>
                <span className={styles.certIcon}>✓</span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
