'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Images, Layers, BookOpen, ShieldCheck } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home', mobileLabel: 'Home', icon: Home },
  { to: '/gallery', label: '365 Gallery', mobileLabel: '365 Pics', icon: Images },
  { to: '/breeds', label: 'Tiger Breeds', mobileLabel: 'Breeds', icon: Layers },
  { to: '/encyclopedia', label: 'Encyclopedia', mobileLabel: 'Wiki', icon: BookOpen },
  { to: '/conservation', label: 'Conservation', mobileLabel: 'Save', icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname() ?? '';

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      <header className="top-header">
        <div className="container top-header-inner glass-panel">
          <Link href="/" className="brand-logo" aria-label="TigerVerse 365 Home">
            <span className="brand-badge clay-pill">🐯</span>
            <div>
              <span className="brand-title">TigerVerse</span>
              <span className="brand-tag">365</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Primary Desktop Navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                href={to}
                className={`desktop-nav-link ${isActive(to) ? 'active' : ''}`}
              >
                <Icon size={17} />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          <Link href="/gallery" className="clay-btn header-cta">
            Explore 365
          </Link>
        </div>
      </header>

      <nav className="mobile-bottom-nav glass-panel" aria-label="Mobile Bottom Navigation">
        {NAV_ITEMS.map(({ to, mobileLabel, icon: Icon }) => (
          <Link
            key={to}
            href={to}
            className={`mobile-nav-item ${isActive(to) ? 'active' : ''}`}
          >
            <span className="mobile-nav-icon">
              <Icon size={20} />
            </span>
            <span className="mobile-nav-label">{mobileLabel}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
