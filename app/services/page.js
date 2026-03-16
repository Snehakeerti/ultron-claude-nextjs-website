import Link from 'next/link';
import styles from './services.module.css';

const services = [
  {
    category: 'Repair Services',
    icon: '🔧',
    items: [
      { name: 'Laptop Screen Replacement', price: '₹1,800+', time: '2–4 hrs', desc: 'All brands — HP, Dell, Lenovo, Asus, Acer, Apple MacBook. Original or OEM screens available.' },
      { name: 'Motherboard Repair', price: '₹2,500+', time: '24–48 hrs', desc: 'Component-level diagnosis and repair, BIOS flashing, chipset replacement for laptops and desktops.' },
      { name: 'Keyboard Replacement', price: '₹800+', time: '1–2 hrs', desc: 'Internal laptop keyboards and external mechanical keyboards. All layouts and language models.' },
      { name: 'Battery Replacement', price: '₹1,200+', time: '1 hr', desc: 'Genuine replacement batteries for laptops, with proper calibration and health verification post-service.' },
      { name: 'Charging Port Repair', price: '₹600+', time: '1–3 hrs', desc: 'DC jack replacement, USB-C port soldering, and full power delivery circuit diagnosis.' },
    ]
  },
  {
    category: 'Software Services',
    icon: '💿',
    items: [
      { name: 'OS Installation & Setup', price: '₹500', time: '2 hrs', desc: 'Windows 10/11, Ubuntu, macOS. Complete setup including drivers, updates, and essential software.' },
      { name: 'Virus & Malware Removal', price: '₹600', time: '3–4 hrs', desc: 'Deep system scan, rootkit removal, security hardening, and safe browser/system restoration.' },
      { name: 'Data Backup & Migration', price: '₹700+', time: '2–6 hrs', desc: 'Secure transfer of all files, photos, documents, and app data between devices or drives.' },
      { name: 'Driver Update & Optimization', price: '₹400', time: '1–2 hrs', desc: 'Full driver refresh, startup optimization, registry cleanup, and performance tuning.' },
    ]
  },
  {
    category: 'Data Recovery',
    icon: '💾',
    items: [
      { name: 'HDD Data Recovery', price: '₹2,000+', time: '24–72 hrs', desc: 'Recovery from physically damaged, logically corrupted, or formatted hard drives using advanced tools.' },
      { name: 'SSD Data Recovery', price: '₹3,000+', time: '48–96 hrs', desc: 'Specialized NAND flash recovery techniques for SSDs that won\'t boot or are not detected.' },
      { name: 'USB & Memory Card Recovery', price: '₹1,200+', time: '2–8 hrs', desc: 'Recover photos, documents, and media from damaged or reformatted USB drives and SD cards.' },
    ]
  },
  {
    category: 'Network & IT',
    icon: '🌐',
    items: [
      { name: 'Home Network Setup', price: '₹1,000', time: '2–3 hrs', desc: 'Router configuration, Wi-Fi optimization, parental controls, and guest network setup.' },
      { name: 'Office LAN Setup', price: '₹5,000+', time: '1 day', desc: 'Structured cabling, switch configuration, network printer setup, and file sharing.' },
      { name: 'Server Installation', price: '₹8,000+', time: '1–2 days', desc: 'Windows/Linux server setup, Active Directory, NAS configuration, and backup solutions.' },
      { name: 'IT AMC (Annual)', price: 'Custom', time: 'Ongoing', desc: 'Preventive maintenance, priority support, and unlimited service visits for businesses.' },
    ]
  },
];

export default function Services() {
  return (
    <>
      <section className={`page-hero grid-bg`}>
        <div className="container">
          <p className="section-label">What We Offer</p>
          <h1 className="section-title">Our <span>Services</span></h1>
          <div className="divider" />
          <p className="section-desc">
            Comprehensive computer repair and IT solutions for individuals, professionals, and enterprises. Transparent pricing. No hidden fees. Guaranteed quality.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {services.map((cat, ci) => (
            <div key={cat.category} className={styles.catBlock}>
              <div className={styles.catHeader}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <div>
                  <p className="section-label" style={{ marginBottom: '0.4rem' }}>{`0${ci + 1}`}</p>
                  <h2 className={styles.catTitle}>{cat.category}</h2>
                </div>
              </div>
              <div className={styles.serviceGrid}>
                {cat.items.map(item => (
                  <div key={item.name} className={styles.serviceCard}>
                    <div className={styles.cardTop}>
                      <h3 className={styles.cardName}>{item.name}</h3>
                      <div className={styles.cardMeta}>
                        <span className={styles.cardPrice}>{item.price}</span>
                        <span className={styles.cardTime}>⏱ {item.time}</span>
                      </div>
                    </div>
                    <p className={styles.cardDesc}>{item.desc}</p>
                    <div className={styles.cardGlow} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className={`section grid-bg ${styles.processSec}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="section-label">How It Works</p>
            <h2 className="section-title">Our Repair <span>Process</span></h2>
            <div className="divider" />
          </div>
          <div className={styles.processGrid}>
            {[
              { step: '01', title: 'Drop Off / Pickup', desc: 'Bring your device to our center or request a doorstep pickup within Coimbatore city.' },
              { step: '02', title: 'Free Diagnosis', desc: 'Our technicians perform a thorough diagnostic within 2 hours. No charge for this assessment.' },
              { step: '03', title: 'Quotation', desc: 'You receive a detailed quote with part costs and labour charges. No work begins without your approval.' },
              { step: '04', title: 'Repair', desc: 'Certified technicians execute the repair using genuine parts with precision and care.' },
              { step: '05', title: 'Quality Check', desc: 'Every device goes through a multi-point quality check before being returned to you.' },
              { step: '06', title: 'Delivery + Warranty', desc: 'Collect your device or request delivery, backed by our 90-day service warranty.' },
            ].map((p) => (
              <div key={p.step} className={styles.processCard}>
                <div className={styles.processStep}>{p.step}</div>
                <h4 className={styles.processTitle}>{p.title}</h4>
                <p className={styles.processDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.ctaStrip}>
        <div className="container">
          <p>Need a service not listed here? We handle it all.</p>
          <Link href="/contact" className="btn btn-primary">Contact Us</Link>
        </div>
      </div>
    </>
  );
}
