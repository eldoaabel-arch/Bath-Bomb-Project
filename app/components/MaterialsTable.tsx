'use client';

import { useState, useEffect, useRef } from 'react';

export const ESTER_NAME = 'Ethyl Butanoate';
export const ESTER_FORMULA = 'C₆H₁₂O₂';

const MATERIALS = [
  { name: 'Sodium Hydrogen Carbonate', formula: 'NaHCO₃', family: 'Inorganic Salt', role: 'Base component', tag: 'product' },
  { name: '2-Hydroxypropane-1,2,3-tricarboxylic Acid', sub: 'Citric Acid', formula: 'C₆H₈O₇', family: 'Carboxylic Acid', role: 'Acid component', tag: 'product' },
  { name: 'Cornstarch', sub: 'Amylose & Amylopectin', formula: '(C₆H₁₀O₅)ₙ', family: 'Natural Polymer', role: 'Binder / filler', tag: 'product' },
  { name: 'Triacylglycerols', sub: 'Vegetable Oil', formula: '–', family: 'Ester (triacylglycerol)', role: 'Fragrance carrier', tag: 'product' },
  { name: 'Ethyl Butanoate', formula: 'C₆H₁₂O₂', family: 'Ester', role: 'Fragrance', tag: 'product' },
  { name: 'Ethanol', formula: 'C₂H₅OH', family: 'Alcohol', role: 'Esterification starting material', tag: 'starting' },
  { name: 'Butanoic Acid', formula: 'C₄H₈O₂', family: 'Carboxylic Acid', role: 'Esterification starting material', tag: 'starting' },
  { name: 'Sulfuric Acid', sub: 'Catalyst', formula: 'H₂SO₄', family: 'Inorganic Acid', role: 'Esterification catalyst', tag: 'starting' },
  { name: 'Water', sub: 'Byproduct', formula: 'H₂O', family: 'Inorganic Compound', role: 'Esterification byproduct', tag: 'byproduct' },
  { name: 'PVC Shrink Film', formula: '(C₂H₃Cl)ₙ', family: 'Synthetic Polymer', role: 'Packaging', tag: 'packaging' },
];

const TAG_STYLES: Record<string, React.CSSProperties> = {
  product:   { background: 'rgba(106,158,110,0.15)', color: '#6a9e6e', border: '1px solid rgba(106,158,110,0.3)' },
  starting:  { background: 'rgba(212,168,67,0.12)', color: '#d4a843', border: '1px solid rgba(212,168,67,0.3)' },
  byproduct: { background: 'rgba(168,201,168,0.08)', color: '#a8c9a8', border: '1px solid rgba(168,201,168,0.2)' },
  packaging: { background: 'rgba(240,237,230,0.06)', color: 'rgba(240,237,230,0.5)', border: '1px solid rgba(240,237,230,0.15)' },
};

const TAG_LABELS: Record<string, string> = {
  product:   'In Product',
  starting:  'Starting Material',
  byproduct: 'Byproduct',
  packaging: 'Packaging',
};

export default function MaterialsTable() {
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
    <section id="materials" style={{ backgroundColor: 'var(--green-deep)', padding: '120px 24px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }} ref={sectionRef}>

        <div style={{ ...fadeUp(0), display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>
              01 — Materials
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(28px, 5vw, 44px)', color: 'var(--text-primary)', lineHeight: 1.1 }}>
              What Goes Inside
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(TAG_LABELS).map(([key, label]) => (
              <span key={key} style={{ ...TAG_STYLES[key], fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.06em', padding: '4px 10px', borderRadius: 3 }}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div style={{ ...fadeUp(0.15), overflowX: 'auto', border: '1px solid var(--border)', borderRadius: 6 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
            <thead>
              <tr style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                {['Compound', 'Formula', 'Organic Family', 'Role', 'Type'].map(h => (
                  <th key={h} style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                    fontSize: 11,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    padding: '14px 20px',
                    textAlign: 'left',
                    borderBottom: '1px solid var(--border)',
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATERIALS.map((m, i) => (
                <tr
                  key={i}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(212,168,67,0.04)')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                  style={{ transition: 'background 0.2s' }}
                >
                  <td style={{ padding: '15px 20px', borderBottom: '1px solid var(--border)' }}>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 400, color: 'var(--text-primary)', lineHeight: 1.4 }}>{m.name}</p>
                    {'sub' in m && m.sub && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{m.sub}</p>}
                  </td>
                  <td style={{ padding: '15px 20px', fontFamily: 'monospace', fontSize: 13, color: 'var(--gold-light)', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }}>{m.formula}</td>
                  <td style={{ padding: '15px 20px', fontSize: 13, color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }}>{m.family}</td>
                  <td style={{ padding: '15px 20px', fontSize: 13, color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }}>{m.role}</td>
                  <td style={{ padding: '15px 20px', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ ...TAG_STYLES[m.tag], fontFamily: 'var(--font-body)', fontSize: 11, padding: '3px 9px', borderRadius: 3, whiteSpace: 'nowrap' }}>
                      {TAG_LABELS[m.tag]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}