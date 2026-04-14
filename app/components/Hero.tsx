'use client';

import { useState, useEffect } from 'react';

export const PRODUCT_NAME = 'Ester Bliss Co.';
export const SCENT = 'Pineapple';

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  const fadeUp = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(36px)',
    transition: `opacity 1s ease ${delay}s, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
  });

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '100px 24px 80px',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: 'var(--green-deep)',
    }}>
      {/* Background radial glow */}
      <div style={{
        position: 'absolute',
        top: '35%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 700, height: 700,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,168,67,0.12) 0%, rgba(42,82,48,0.08) 45%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Top gold line */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 3,
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        opacity: 0.6,
      }} />

      {/* Noise texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
        pointerEvents: 'none',
      }} />

      {/* Tag */}
      <div style={{ ...fadeUp(0), marginBottom: 28 }}>
        <span style={{
          display: 'inline-block',
          fontFamily: 'var(--font-body)',
          fontWeight: 400,
          fontSize: 11,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--gold)',
          border: '1px solid var(--border-gold)',
          padding: '5px 16px',
          borderRadius: 2,
          backgroundColor: 'rgba(212,168,67,0.06)',
        }}>
          SCH4U · Chemistry in a Bathtub
        </span>
      </div>

      {/* Main title */}
      <div style={{ ...fadeUp(0.15) }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 900,
          fontSize: 'clamp(60px, 12vw, 128px)',
          lineHeight: 0.9,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
        }}>
          Ester<br />
          <em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>Bliss</em><br />
          Co.
        </h1>
      </div>

      {/* Tagline */}
      <div style={{ ...fadeUp(0.3), marginTop: 32, maxWidth: 440 }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontStyle: 'italic',
          fontSize: 'clamp(17px, 2.2vw, 22px)',
          fontWeight: 400,
          color: 'var(--text-secondary)',
          lineHeight: 1.65,
        }}>
          Drop. Fizz. Smile.
        </p>
        <p style={{
          marginTop: 14,
          fontFamily: 'var(--font-body)',
          fontSize: 14,
          fontWeight: 300,
          color: 'var(--text-muted)',
          lineHeight: 1.7,
          letterSpacing: '0.02em',
        }}>
          A hand-synthesized pineapple bath bomb,<br />crafted in the pursuit of chemistry.
        </p>
      </div>

      {/* Stats strip */}
      <div style={{
        ...fadeUp(0.45),
        marginTop: 56,
        display: 'flex',
        border: '1px solid var(--border)',
        borderRadius: 4,
        overflow: 'hidden',
        backgroundColor: 'rgba(255,255,255,0.02)',
      }}>
        {[
          { label: 'Scent', value: 'Pineapple' },
          { label: 'Fragrance', value: 'Ethyl Butanoate' },
          { label: 'Reaction', value: 'Acid–Base + Ester' },
        ].map((s, i) => (
          <div key={i} style={{
            padding: '14px 28px',
            borderRight: i < 2 ? '1px solid var(--border)' : 'none',
            textAlign: 'center',
          }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 4 }}>{s.label}</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Scroll cue */}
      <div style={{ ...fadeUp(0.6), marginTop: 64, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scroll</span>
        <div style={{ width: 1, height: 52, background: 'linear-gradient(to bottom, var(--gold), transparent)', opacity: 0.5 }} />
      </div>
    </section>
  );
}