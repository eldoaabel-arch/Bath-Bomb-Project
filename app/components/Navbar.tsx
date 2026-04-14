'use client';

import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Materials', href: '#materials' },
  { label: 'Properties', href: '#properties' },
  { label: 'Chemistry', href: '#chemistry' },
  { label: 'Label', href: '#label' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 40px',
      backgroundColor: scrolled ? 'rgba(14,26,14,0.92)' : 'transparent',
      borderBottom: scrolled ? '1px solid rgba(212,168,67,0.15)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
      transition: 'all 0.5s ease',
    }}>

      {/* Wordmark */}
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 15,
          color: 'var(--text-primary)',
          letterSpacing: '0.04em',
        }}>
          Ester Bliss Co.
        </span>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: 11,
          color: 'var(--gold)',
          letterSpacing: '0.06em',
          marginTop: 2,
        }}>
          Drop. Fizz. Smile.
        </span>
      </div>

      {/* Centered nav links */}
      <div style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 36,
        alignItems: 'center',
      }}>
        {NAV_ITEMS.map(item => (
          <a
            key={item.href}
            href={item.href}
            onClick={e => handleClick(e, item.href)}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 12,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-light)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* Right side course tag */}
      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: 11,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--text-muted)',
      }}>
        SCH4U
      </span>
    </nav>
  );
}