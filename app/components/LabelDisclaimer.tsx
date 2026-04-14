'use client';

import { useState, useEffect, useRef } from 'react';
import { PRODUCT_NAME, SCENT } from './Hero';
import { ESTER_NAME } from './MaterialsTable';

export default function LabelDisclaimer() {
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
    <section id="label" style={{ backgroundColor: 'var(--green-dark)', padding: '120px 24px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }} ref={sectionRef}>

        <div style={fadeUp(0)}>
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>
            04 — Label & Disclaimer
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(28px, 5vw, 44px)', color: 'var(--text-primary)', marginBottom: 56, lineHeight: 1.1 }}>
            Know Before You Soak
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>

          {/* Product label */}
          <div style={{
            ...fadeUp(0.1),
            backgroundColor: 'var(--green-deep)',
            border: '1px solid var(--border-gold)',
            borderRadius: 6,
            overflow: 'hidden',
          }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(212,168,67,0.18), rgba(212,168,67,0.05))',
              borderBottom: '1px solid var(--border-gold)',
              padding: '28px 32px',
            }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, color: 'var(--text-primary)', lineHeight: 1.1 }}>{PRODUCT_NAME}</p>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 14, color: 'var(--gold)', marginTop: 6 }}>Drop. Fizz. Smile.</p>
            </div>
            <div style={{ padding: '28px 32px' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
                Product Information
              </p>
              {[
                { label: 'Scent', value: SCENT },
                { label: 'Classification', value: 'Organic / Chemical' },
                { label: 'Fragrance Compound', value: ESTER_NAME },
                { label: 'Fragrance Formula', value: 'C₆H₁₂O₂' },
                { label: 'Acid Component', value: 'Citric Acid (C₆H₈O₇)' },
                { label: 'Base Component', value: 'NaHCO₃' },
                { label: 'Fragrance Carrier', value: 'Triacylglycerols (Vegetable Oil)' },
                { label: 'Binder', value: 'Cornstarch' },
                { label: 'Packaging', value: 'PVC Shrink Film' },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '9px 0',
                  borderBottom: '1px solid var(--border)',
                  gap: 12,
                }}>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-muted)', flexShrink: 0 }}>{row.label}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-primary)', textAlign: 'right' }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Scent disclaimer */}
            <div style={{
              ...fadeUp(0.2),
              backgroundColor: 'var(--green-deep)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              padding: '28px 32px',
              flex: 1,
            }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
                Scent Disclaimer
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'var(--gold-light)', lineHeight: 1.6, marginBottom: 18 }}>
                "The scent may differ from the natural source."
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 300, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
                Esters synthesized in a lab environment are structurally similar but not identical to those found in nature. Natural pineapple scent is a complex mixture of many compounds, while our synthesized ester is a single isolated molecule. Trace impurities from the synthesis process may also alter the final aroma.
              </p>
            </div>

            {/* Why ethyl butanoate */}
            <div style={{
              ...fadeUp(0.3),
              backgroundColor: 'rgba(212,168,67,0.05)',
              border: '1px solid var(--border-gold)',
              borderRadius: 6,
              padding: '24px 32px',
            }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>
                Why Ethyl Butanoate?
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 300, lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                Ethyl butanoate (C₆H₁₂O₂) is the primary ester responsible for the characteristic pineapple aroma. It occurs naturally in the pineapple fruit and can be replicated via Fischer esterification from readily available reagents — butanoic acid and ethanol — using concentrated H₂SO₄ as a catalyst.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}