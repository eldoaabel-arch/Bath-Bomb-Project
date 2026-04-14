'use client';

const QUICK_LINKS = [
  { label: 'Materials', href: '#materials' },
  { label: 'Properties', href: '#properties' },
  { label: 'Chemistry', href: '#chemistry' },
  { label: 'Label & Disclaimer', href: '#label' },
];

export default function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: 'var(--green-deep)', padding: '0 24px' }}>
      <div style={{
        maxWidth: 1040,
        margin: '0 auto',
        borderTop: '1px solid var(--border)',
        paddingTop: 64,
        paddingBottom: 40,
      }}>

        {/* Footer top: brand + links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48,
          marginBottom: 56,
        }}>

          {/* Brand column */}
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--text-primary)', marginBottom: 6 }}>
              Ester Bliss Co.
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--gold)', marginBottom: 16 }}>
              Drop. Fizz. Smile.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>
              A hand-synthesized pineapple bath bomb crafted for SCH4U Chemistry — Chemistry in a Bathtub.
            </p>
          </div>

          {/* Quick links column */}
          <div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 20,
            }}>
              Quick Links
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {QUICK_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleClick(e, link.href)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                    width: 'fit-content',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-light)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Product info column */}
          <div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              marginBottom: 20,
            }}>
              Product
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Scent', value: 'Pineapple' },
                { label: 'Fragrance', value: 'Ethyl Butanoate' },
                { label: 'Packaging', value: 'PVC Shrink Film' },
                { label: 'Course', value: 'SCH4U' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-muted)', minWidth: 80 }}>{item.label}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-secondary)' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer bottom: copyright */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: 28,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
            © {new Date().getFullYear()} Ester Bliss Co. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            SCH4U — Chemistry in a Bathtub
          </p>
        </div>

      </div>
    </footer>
  );
}