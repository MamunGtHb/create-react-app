import React from 'react';

const STATS = [
  { value: '12,500+', label: 'People trained' },
  { value: '7,800', label: 'Jobs placed' },
  { value: '24', label: 'Districts reached' },
  { value: '63%', label: 'Women participants' },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        {STATS.map((s) => (
          <div key={s.label} className="stats__item">
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
