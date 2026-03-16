import styles from './gallery.module.css';

const galleryItems = [
  { id: 1, category: 'Repairs', title: 'MacBook Pro Logic Board Repair', desc: 'Component-level soldering on M1 MacBook Pro motherboard', tag: 'Motherboard', wide: true },
  { id: 2, category: 'Workspace', title: 'Diagnostic Workbench', desc: 'Our ESD-safe diagnostic and repair workstations', tag: 'Lab' },
  { id: 3, category: 'Repairs', title: 'Laptop Screen Replacement', desc: '15.6" FHD IPS screen replacement on Lenovo ThinkPad', tag: 'Display' },
  { id: 4, category: 'Upgrades', title: 'SSD Upgrade Setup', desc: 'M.2 NVMe SSD installation in Dell XPS 15', tag: 'Storage' },
  { id: 5, category: 'Workspace', title: 'Parts Storage System', desc: 'Our organized OEM parts and component inventory', tag: 'Inventory', wide: true },
  { id: 6, category: 'Repairs', title: 'Keyboard Replacement', desc: 'Full keyboard assembly swap on HP Pavilion 14', tag: 'Keyboard' },
  { id: 7, category: 'Network', title: 'Server Room Setup', desc: 'Rackmount server installation for a Coimbatore client', tag: 'Server' },
  { id: 8, category: 'Upgrades', title: 'RAM Upgrade — iMac', desc: '64GB DDR4 upgrade on Apple iMac 27"', tag: 'RAM' },
  { id: 9, category: 'Repairs', title: 'Water Damage Recovery', desc: 'Successful corrosion removal and circuit restoration', tag: 'Damage', wide: true },
  { id: 10, category: 'Network', title: 'Office LAN Cabling', desc: 'Structured CAT6 cabling for 50-node office network', tag: 'Networking' },
  { id: 11, category: 'Workspace', title: 'Testing Station', desc: 'Post-repair multi-point testing and quality assurance station', tag: 'QA' },
  { id: 12, category: 'Upgrades', title: 'GPU Upgrade — Desktop', desc: 'RTX 4070 installation on custom gaming PC build', tag: 'GPU' },
];

const colors = [
  'rgba(0,80,200,0.15)', 'rgba(0,100,180,0.1)', 'rgba(0,60,150,0.2)',
  'rgba(0,120,200,0.12)', 'rgba(0,50,180,0.18)', 'rgba(0,90,160,0.14)',
];

export default function Gallery() {
  return (
    <>
      <section className="page-hero grid-bg">
        <div className="container">
          <p className="section-label">Our Work</p>
          <h1 className="section-title">Work <span>Gallery</span></h1>
          <div className="divider" />
          <p className="section-desc">
            A showcase of our repairs, upgrades, network installations, and workspace. Real work, real results.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter Bar */}
          <div className={styles.filterBar}>
            {['All', 'Repairs', 'Upgrades', 'Network', 'Workspace'].map(f => (
              <button key={f} className={`${styles.filterBtn} ${f === 'All' ? styles.active : ''}`}>
                {f}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className={styles.galleryGrid}>
            {galleryItems.map((item, i) => (
              <div
                key={item.id}
                className={`${styles.galleryItem} ${item.wide ? styles.wide : ''}`}
              >
                <div
                  className={styles.galleryImg}
                  style={{ background: `linear-gradient(135deg, ${colors[i % colors.length]}, rgba(10,10,20,1))` }}
                >
                  {/* Abstract visual */}
                  <svg width="100%" height="100%" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <radialGradient id={`g${item.id}`} cx="50%" cy="50%" r="60%">
                        <stop offset="0%" stopColor="#0080ff" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#000" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="400" height="260" fill={`url(#g${item.id})`} />
                    <circle cx={100 + (i * 47) % 200} cy={80 + (i * 31) % 100} r="60" fill="none" stroke="rgba(0,128,255,0.15)" strokeWidth="1" />
                    <circle cx={200 + (i * 53) % 150} cy={130 + (i * 29) % 80} r="40" fill="none" stroke="rgba(0,170,255,0.1)" strokeWidth="0.5" />
                    <rect x={30 + (i*41)%100} y={40 + (i*37)%80} width="80" height="50" rx="4" fill="none" stroke="rgba(0,128,255,0.2)" strokeWidth="1" />
                    <line x1="0" y1={130 + i*10} x2="400" y2={130 + i*10} stroke="rgba(0,80,200,0.1)" strokeWidth="1" />
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle"
                      fontSize="42" fill="rgba(0,128,255,0.25)" fontFamily="Rajdhani">
                      {item.tag}
                    </text>
                  </svg>
                </div>
                <div className={styles.galleryOverlay}>
                  <div className={styles.galleryMeta}>
                    <span className={styles.galleryCategory}>{item.category}</span>
                    <span className={styles.galleryTag}>{item.tag}</span>
                  </div>
                  <h3 className={styles.galleryTitle}>{item.title}</h3>
                  <p className={styles.galleryDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={`section-sm ${styles.statsSec}`}>
        <div className="container">
          <div className={styles.statsRow}>
            {[
              { num: '8,500+', label: 'Devices Repaired' },
              { num: '2,000+', label: 'Gallery Projects' },
              { num: '500+', label: 'Corporate Clients' },
              { num: '99%', label: 'Data Recovery Rate' },
            ].map(s => (
              <div key={s.label} className={styles.statBox}>
                <span className="stat-number">{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
