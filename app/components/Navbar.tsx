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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 640) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, menuOpen ? 300 : 0);
  };

  const navBg = scrolled || menuOpen ? 'rgba(14,26,14,0.92)' : 'transparent';
  const navBorder = scrolled || menuOpen ? '1px solid rgba(212,168,67,0.15)' : '1px solid transparent';
  const navBackdrop = scrolled || menuOpen ? 'blur(16px)' : 'none';

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        backgroundColor: navBg,
        borderBottom: navBorder,
        backdropFilter: navBackdrop,
        WebkitBackdropFilter: navBackdrop,
        transition: 'all 0.5s ease',
      }}>

        {/* Wordmark */}
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, zIndex: 1 }}>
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

        {/* Centered nav links — desktop only */}
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 36,
          alignItems: 'center',
        }}
          className="desktop-nav"
        >
          {NAV_ITEMS.map(item => (
            
              <a key={item.href}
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

        {/* Right side — SCH4U tag (desktop) + hamburger (mobile) */}
        <div style={{ display: 'flex', alignItems: 'center', zIndex: 1 }}>
          <span
            className="course-tag"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}
          >
            SCH4U
          </span>

          {/* Hamburger button — mobile only */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              display: 'none',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 5,
              width: 36,
              height: 36,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 4,
              marginLeft: 8,
            }}
          >
            {/* Three bars that morph into X */}
            <span style={{
              display: 'block',
              width: 22,
              height: 1.5,
              backgroundColor: 'var(--gold)',
              borderRadius: 2,
              transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : 'none',
              transition: 'transform 0.3s ease',
            }} />
            <span style={{
              display: 'block',
              width: 22,
              height: 1.5,
              backgroundColor: 'var(--gold)',
              borderRadius: 2,
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.3s ease',
            }} />
            <span style={{
              display: 'block',
              width: 22,
              height: 1.5,
              backgroundColor: 'var(--gold)',
              borderRadius: 2,
              transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none',
              transition: 'transform 0.3s ease',
            }} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      <div
        className="mobile-menu"
        style={{
          position: 'fixed',
          top: 64,
          left: 0,
          right: 0,
          zIndex: 99,
          backgroundColor: 'rgba(14,26,14,0.97)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(212,168,67,0.15)',
          display: 'none',
          flexDirection: 'column',
          padding: '16px 0 24px',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-8px)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}
      >
        {NAV_ITEMS.map((item, i) => (
          
            <a key={item.href}
            href={item.href}
            onClick={e => handleClick(e, item.href)}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 13,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              padding: '14px 40px',
              borderBottom: i < NAV_ITEMS.length - 1 ? '1px solid rgba(212,168,67,0.08)' : 'none',
              transition: 'color 0.2s ease, background 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = 'var(--gold-light)';
              e.currentTarget.style.background = 'rgba(212,168,67,0.04)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            {item.label}
          </a>
        ))}

        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: 11,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          padding: '20px 40px 0',
        }}>
          SCH4U
        </span>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .course-tag { display: none !important; }
          .hamburger { display: flex !important; }
          .mobile-menu { display: flex !important; }
        }
      `}</style>
    </>
  );
}