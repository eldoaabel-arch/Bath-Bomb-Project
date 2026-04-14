'use client';

import { useState, useEffect, useRef } from 'react';

type Compound = {
  num: string;
  compound: string;
  formula: string;
  properties: string;
  structure: string;
  color: string;
  sub?: string;
  badge?: string;
};

const NON_POLYMERS: Compound[] = [
  {
    num: '01',
    compound: 'Ethyl Butanoate',
    formula: 'C₆H₁₂O₂',
    properties: 'Insoluble in water, volatile, pleasant pineapple smell.',
    structure: 'Contains a polar carbonyl (C=O) and C–O bond, but the ethyl and butyl chains are nonpolar. Weak dipole–dipole and London dispersion forces; cannot hydrogen bond strongly with water (no O–H group).',
    color: 'var(--gold)',
  },
  {
    num: '02',
    compound: 'Citric Acid',
    formula: 'C₆H₈O₇',
    properties: 'High water solubility, high melting point, strongly acidic.',
    structure: 'Three –COOH groups, each can donate and accept hydrogen bonds. Extensive intermolecular hydrogen bonding and strong dipole–dipole interactions drive high solubility.',
    color: 'var(--gold-light)',
  },
  {
    num: '03',
    compound: 'Sodium Hydrogen Carbonate',
    formula: 'NaHCO₃',
    properties: 'Soluble in water, conducts electricity in solution, reacts rapidly with acids.',
    structure: 'Ionic lattice of Na⁺ and HCO₃⁻. Water molecules hydrate the ions, overcoming lattice energy and enabling full dissolution.',
    color: 'var(--green-light)',
  },
];

const POLYMERS: Compound[] = [
  {
    num: '04',
    compound: 'Cornstarch',
    sub: 'Natural Polymer — Amylose & Amylopectin',
    formula: '(C₆H₁₀O₅)ₙ',
    properties: 'Absorbs water, swells, forms a paste when heated.',
    structure: 'Many –OH groups form hydrogen bonds with water. Granular structure maintained by extensive hydrogen bonding between polymer chains.',
    color: 'var(--green-pale)',
    badge: 'Natural Polymer',
  },
  {
    num: '05',
    compound: 'PVC Shrink Film',
    sub: 'Synthetic Polymer — Packaging',
    formula: '(C₂H₃Cl)ₙ',
    properties: 'Hydrophobic, flexible, non-biodegradable, heat-shrinkable.',
    structure: 'Long chains with C–Cl dipoles but no hydrogen bonding capacity with water. Only London dispersion forces between chains; inherently hydrophobic.',
    color: 'var(--text-muted)',
    badge: 'Synthetic Polymer',
  },
];

export default function PropertiesGrid() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const fadeUp = (delay: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  });

  const Card = ({ p, delay }: { p: Compound; delay: number }) => (
    <div
      style={{
        ...fadeUp(delay),
        backgroundColor: 'var(--green-deep)',
        border: '1px solid var(--border)',
        padding: '32px 28px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
        borderRadius: 4,
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(212,168,67,0.3)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      }}
    >
      <span style={{
        position: 'absolute', top: 16, right: 20,
        fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 52,
        color: 'rgba(255,255,255,0.03)', lineHeight: 1, userSelect: 'none',
      }}>{p.num}</span>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: p.color, flexShrink: 0 }} />
        {p.badge && (
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.12em',
            textTransform: 'uppercase', color: p.color,
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid ${p.color}33`,
            padding: '2px 8px', borderRadius: 2
          }}>
            {p.badge}
          </span>
        )}
      </div>

      <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: p.color, marginBottom: 4, fontWeight: 500 }}>
        {p.compound}
      </p>

      {p.sub && (
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
          {p.sub}
        </p>
      )}

      <p style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--text-muted)', marginBottom: 18 }}>
        {p.formula}
      </p>

      <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.7, color: 'var(--text-primary)', marginBottom: 16 }}>
        <strong style={{ color: p.color, fontWeight: 500 }}>Properties: </strong>
        {p.properties}
      </p>

      <div style={{ height: 1, background: 'var(--border)', marginBottom: 14 }} />

      <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
        <strong style={{
          fontStyle: 'normal',
          fontFamily: 'var(--font-body)',
          fontSize: 11,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
          fontWeight: 500
        }}>
          IMF Explanation
        </strong>
        <br />
        {p.structure}
      </p>
    </div>
  );

  return (
    <section id="properties" style={{ backgroundColor: 'var(--green-dark)', padding: '120px 24px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }} ref={sectionRef}>

        <div style={fadeUp(0)}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 12 }}>
            02 — Physical Properties
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 5vw, 44px)', color: 'var(--text-primary)', marginBottom: 16 }}>
            Structure & Properties
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--text-muted)', marginBottom: 56 }}>
            Three non-polymers and two polymers, analysed by intermolecular forces.
          </p>
        </div>

        <p style={{ ...fadeUp(0.05), fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
          Non-Polymers
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, marginBottom: 48 }}>
          {NON_POLYMERS.map((p, i) => <Card key={i} p={p} delay={0.1 + i * 0.08} />)}
        </div>

        <p style={{ ...fadeUp(0.35), fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>
          Polymers
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {POLYMERS.map((p, i) => <Card key={i} p={p} delay={0.4 + i * 0.08} />)}
        </div>

      </div>
    </section>
  );
}