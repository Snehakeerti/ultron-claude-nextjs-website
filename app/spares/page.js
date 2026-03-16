import Link from 'next/link';
import styles from './spares.module.css';

const categories = [
  { icon: '💿', name: 'Storage Drives', count: '120+ SKUs' },
  { icon: '🧠', name: 'RAM Modules', count: '80+ SKUs' },
  { icon: '🖥️', name: 'Laptop Screens', count: '200+ SKUs' },
  { icon: '⌨️', name: 'Keyboards', count: '150+ SKUs' },
  { icon: '🔋', name: 'Batteries', count: '100+ SKUs' },
  { icon: '🌡️', name: 'Cooling Systems', count: '60+ SKUs' },
  { icon: '📡', name: 'Wireless Cards', count: '40+ SKUs' },
  { icon: '🔌', name: 'Power Supplies', count: '70+ SKUs' },
];

const featured = [
  { name: 'Samsung 870 EVO SSD', capacity: '500GB', brand: 'Samsung', type: 'SSD', price: '₹3,499', badge: 'Popular', stock: 'In Stock' },
  { name: 'Kingston DDR4 RAM', capacity: '8GB 3200MHz', brand: 'Kingston', type: 'RAM', price: '₹1,899', badge: 'Best Value', stock: 'In Stock' },
  { name: 'HP Laptop Screen 15.6"', capacity: 'FHD IPS', brand: 'HP OEM', type: 'Display', price: '₹2,200', badge: 'OEM', stock: 'In Stock' },
  { name: 'Dell Latitude Battery', capacity: '4-Cell 54Wh', brand: 'Dell', type: 'Battery', price: '₹1,650', badge: 'Genuine', stock: 'In Stock' },
  { name: 'Seagate Barracuda HDD', capacity: '1TB 7200RPM', brand: 'Seagate', type: 'HDD', price: '₹2,899', badge: null, stock: 'In Stock' },
  { name: 'Lenovo Keyboard', capacity: 'T480 Series', brand: 'Lenovo', type: 'Keyboard', price: '₹850', badge: null, stock: 'In Stock' },
  { name: 'Crucial DDR5 RAM', capacity: '16GB 4800MHz', brand: 'Crucial', type: 'RAM', price: '₹4,299', badge: 'New', stock: 'Limited' },
  { name: 'WD Blue SSD NVMe', capacity: '1TB M.2', brand: 'Western Digital', type: 'NVMe', price: '₹5,499', badge: 'Fast', stock: 'In Stock' },
];

const brands = ['HP', 'Dell', 'Lenovo', 'Asus', 'Acer', 'Apple', 'Samsung', 'Kingston', 'Seagate', 'WD', 'Crucial', 'Corsair'];

export default function Spares() {
  return (
    <>
      <section className="page-hero grid-bg">
        <div className="container">
          <p className="section-label">Parts & Components</p>
          <h1 className="section-title">Spare <span>Parts</span> Store</h1>
          <div className="divider" />
          <p className="section-desc">
            Genuine, OEM, and high-quality compatible parts for all major laptop and desktop brands. All parts come with warranty and verified compatibility.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className={`section-sm ${styles.catSec}`}>
        <div className="container">
          <div className={styles.catGrid}>
            {categories.map(c => (
              <div key={c.name} className={styles.catCard}>
                <span className={styles.catIcon}>{c.icon}</span>
                <span className={styles.catName}>{c.name}</span>
                <span className={styles.catCount}>{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Parts */}
      <section className={`section ${styles.featuredSec}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="section-label">Featured Parts</p>
            <h2 className="section-title">Popular <span>Items</span></h2>
            <div className="divider" />
            <p className="section-desc">Top-selling components with verified compatibility and warranty coverage.</p>
          </div>

          <div className={styles.partsGrid}>
            {featured.map(p => (
              <div key={p.name} className={styles.partCard}>
                {p.badge && <div className={styles.partBadge}>{p.badge}</div>}
                <div className={styles.partIconArea}>
                  <div className={styles.partIcon}>
                    {p.type === 'SSD' || p.type === 'HDD' || p.type === 'NVMe' ? '💾' :
                     p.type === 'RAM' ? '🧠' :
                     p.type === 'Display' ? '🖥️' :
                     p.type === 'Battery' ? '🔋' :
                     p.type === 'Keyboard' ? '⌨️' : '🔧'}
                  </div>
                </div>
                <div className={styles.partInfo}>
                  <div className={`${styles.partStock} ${p.stock === 'Limited' ? styles.partStockLow : ''}`}>
                    ● {p.stock}
                  </div>
                  <h3 className={styles.partName}>{p.name}</h3>
                  <div className={styles.partMeta}>
                    <span className={styles.partBrand}>{p.brand}</span>
                    <span className={styles.partCapacity}>{p.capacity}</span>
                  </div>
                  <div className={styles.partType}>{p.type}</div>
                  <div className={styles.partBottom}>
                    <span className={styles.partPrice}>{p.price}</span>
                    <Link href="/contact" className={styles.partBtn}>Enquire</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className={`section-sm ${styles.brandsSec}`}>
        <div className="container">
          <p className="section-label" style={{ marginBottom: '2rem' }}>Supported Brands</p>
          <div className={styles.brandsGrid}>
            {brands.map(b => (
              <div key={b} className={styles.brandCard}>{b}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className={`section-sm ${styles.infoBanner}`}>
        <div className="container">
          <div className={styles.infoGrid}>
            {[
              { icon: '✅', title: 'Warranty Covered', desc: 'All parts come with manufacturer or shop warranty of 6–12 months.' },
              { icon: '🚚', title: 'Pan-India Shipping', desc: 'We ship genuine parts across India with secured packaging.' },
              { icon: '🔍', title: 'Compatibility Check', desc: 'Tell us your device model — we find the exact compatible part.' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing with volume discounts for bulk orders.' },
            ].map(i => (
              <div key={i.title} className={styles.infoCard}>
                <div className={styles.infoIcon}>{i.icon}</div>
                <div>
                  <h4 className={styles.infoTitle}>{i.title}</h4>
                  <p className={styles.infoDesc}>{i.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
