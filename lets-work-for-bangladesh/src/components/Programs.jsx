import React from 'react';

const PROGRAMS = [
  {
    icon: '🎓',
    title: 'Skills Academy',
    text: 'Free, hands-on training in tech, tailoring, hospitality, and trades — designed with employers so graduates are job-ready from day one.',
  },
  {
    icon: '🤝',
    title: 'Job Placement',
    text: 'We match trained candidates with vetted employers, provide interview coaching, and follow up for 12 months to make placements stick.',
  },
  {
    icon: '🌱',
    title: 'Entrepreneur Fund',
    text: 'Micro-grants, mentorship, and business training for small founders — helping local shops and workshops grow and hire.',
  },
  {
    icon: '👩‍💻',
    title: 'Women@Work',
    text: 'Dedicated pathways, childcare support, and safe workplaces so more women can earn, lead, and reinvest in their families.',
  },
  {
    icon: '💻',
    title: 'Digital Freelancing',
    text: 'Training in online work — data, design, and development — connecting rural youth to the global digital economy.',
  },
  {
    icon: '📚',
    title: 'Youth Mentorship',
    text: 'Pairing students with working professionals for guidance, networks, and the confidence to aim higher.',
  },
];

export default function Programs() {
  return (
    <section className="programs section" id="programs">
      <div className="container">
        <div className="section__head">
          <p className="section__eyebrow">What we do</p>
          <h2 className="section__title">Programs that build livelihoods</h2>
          <p className="section__sub">
            Every program is a rung on the ladder from learning to earning.
          </p>
        </div>
        <div className="programs__grid">
          {PROGRAMS.map((p) => (
            <article key={p.title} className="program-card">
              <span className="program-card__icon" aria-hidden="true">
                {p.icon}
              </span>
              <h3 className="program-card__title">{p.title}</h3>
              <p className="program-card__text">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
