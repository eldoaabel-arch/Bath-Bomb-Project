'use client';

import { useState, useEffect, useRef } from 'react';

export default function ChemistrySection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const fadeUp = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  return (
    <section id="chemistry" style={{ backgroundColor: 'var(--green-deep)', padding: '120px 24px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }} ref={sectionRef}>

        <div style={fadeUp(0)}>
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>
            03 — The Chemistry
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(28px, 5vw, 44px)', color: 'var(--text-primary)', marginBottom: 56, lineHeight: 1.1 }}>
            What Happens in the Tub
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>

          {/* Fizzing reaction */}
          <div style={{
            ...fadeUp(0.1),
            backgroundColor: 'var(--green-dark)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            overflow: 'hidden',
          }}>
            <div style={{ padding: '10px 24px', backgroundColor: 'rgba(106,158,110,0.15)', borderBottom: '1px solid rgba(106,158,110,0.2)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--green-light)', fontWeight: 500 }}>
                Fizzing Reaction — Acid–Base Neutralization
              </p>
            </div>
            <div style={{ padding: 32 }}>
              <div style={{
                backgroundColor: 'rgba(14,26,14,0.8)',
                border: '1px solid rgba(106,158,110,0.2)',
                borderLeft: '3px solid var(--green-light)',
                borderRadius: 4,
                padding: '20px 24px',
                fontFamily: 'monospace',
                fontSize: 14,
                lineHeight: 2.2,
                color: 'var(--text-primary)',
                marginBottom: 24,
                overflowX: 'auto',
              }}>
                C₆H₈O₇(aq) + 3 NaHCO₃(aq)<br />
                <span style={{ color: 'var(--green-light)' }}>→ Na₃C₆H₅O₇(aq) + 3 CO₂(g) + 3 H₂O(l)</span>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--text-secondary)', marginBottom: 20 }}>
                When the bath bomb dissolves, citric acid and sodium hydrogen carbonate undergo acid-base neutralization. The reaction releases carbon dioxide gas, creating the characteristic fizz that disperses the fragrance across the bath.
              </p>
              <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  'CO₂ gas produces fizzing and disperses the fragrance.',
                  'The reaction is fast because both reactants are ionic or highly polar.',
                  'Sodium citrate remains dissolved in the bath water.',
                ].map((point, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--green-light)', fontFamily: 'monospace', fontSize: 12, marginTop: 2, flexShrink: 0 }}>→</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{point}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 24, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {['Acid–Base', 'Exothermic', 'CO₂ Released'].map(tag => (
                  <span key={tag} style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--green-light)', background: 'rgba(106,158,110,0.1)', border: '1px solid rgba(106,158,110,0.25)', padding: '3px 10px', borderRadius: 2 }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Ester synthesis */}
          <div style={{
            ...fadeUp(0.2),
            backgroundColor: 'var(--green-dark)',
            border: '1px solid var(--border)',
            borderRadius: 6,
            overflow: 'hidden',
          }}>
            <div style={{ padding: '10px 24px', backgroundColor: 'rgba(212,168,67,0.1)', borderBottom: '1px solid rgba(212,168,67,0.2)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontWeight: 500 }}>
                Ester Synthesis — Fischer Esterification
              </p>
            </div>
            <div style={{ padding: 32 }}>
              <div style={{
                backgroundColor: 'rgba(14,26,14,0.8)',
                border: '1px solid rgba(212,168,67,0.2)',
                borderLeft: '3px solid var(--gold)',
                borderRadius: 4,
                padding: '20px 24px',
                fontFamily: 'monospace',
                fontSize: 14,
                lineHeight: 2.2,
                color: 'var(--text-primary)',
                marginBottom: 24,
                overflowX: 'auto',
              }}>
                CH₃CH₂CH₂COOH + C₂H₅OH<br />
                <span style={{ color: 'var(--gold-light)', fontSize: 12 }}>H₂SO₄ (cat.), reflux, Δ</span><br />
                <span style={{ color: 'var(--gold)' }}>⇌ C₆H₁₂O₂ + H₂O</span>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 300, lineHeight: 1.85, color: 'var(--text-secondary)', marginBottom: 20 }}>
                Butanoic acid and ethanol were reacted under reflux with concentrated H₂SO₄ as a catalyst to produce ethyl butanoate — the compound responsible for the pineapple scent — and water as a byproduct.
              </p>
              <ul style={{ paddingLeft: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  'Reversible condensation reaction (⇌).',
                  'H₂SO₄ acts as a catalyst — not consumed.',
                  'Water is produced as a byproduct.',
                ].map((point, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--gold)', fontFamily: 'monospace', fontSize: 12, marginTop: 2, flexShrink: 0 }}>→</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{point}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 24, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {['Condensation', 'Reversible', 'H₂SO₄ Catalyst'].map(tag => (
                  <span key={tag} style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--gold)', background: 'rgba(212,168,67,0.08)', border: '1px solid rgba(212,168,67,0.25)', padding: '3px 10px', borderRadius: 2 }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}