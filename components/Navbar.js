"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [router.pathname]);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/spares', label: 'Spare Parts' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link href="/" className="nav-logo">
            <span className="logo-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="2" y="2" width="10" height="10" stroke="#0066ff" strokeWidth="1.5" />
                <rect x="16" y="2" width="10" height="10" stroke="#0066ff" strokeWidth="1.5" fill="rgba(0,102,255,0.15)" />
                <rect x="2" y="16" width="10" height="10" stroke="#0066ff" strokeWidth="1.5" fill="rgba(0,102,255,0.15)" />
                <rect x="16" y="16" width="10" height="10" stroke="#0066ff" strokeWidth="1.5" />
                <circle cx="14" cy="14" r="3" fill="#0066ff" />
              </svg>
            </span>
            <span className="logo-text">TECH<span>CORE</span></span>
          </Link>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href} className={`nav-link ${router.pathname === l.href ? 'active' : ''}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li><Link href="/contact" className="btn btn-primary nav-cta">Get Quote</Link></li>
          </ul>
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </>
  );
}
