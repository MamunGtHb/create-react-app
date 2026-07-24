import React from 'react';

const VALUES = [
  {
    title: 'Opportunity for all',
    text: 'We believe talent is everywhere, but opportunity is not. Our work closes that gap.',
  },
  {
    title: 'Rooted in community',
    text: 'Programs are designed with local leaders, so solutions fit real needs — not assumptions.',
  },
  {
    title: 'Measured by impact',
    text: 'We track outcomes, not activity. Every program is judged by the livelihoods it creates.',
  },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__grid">
        <div className="about__intro">
          <p className="section__eyebrow">Who we are</p>
          <h2 className="section__title">
            A movement to put Bangladesh to work
          </h2>
          <p className="about__text">
            Let&rsquo;s Work for Bangladesh is a community-driven initiative helping
            people move from uncertainty to stable, dignified livelihoods. We equip
            young people and women with in-demand skills, connect them to employers,
            and support small entrepreneurs to grow — building a future powered by
            local hands and local ideas.
          </p>
          <p className="about__text">
            Since our founding, we&rsquo;ve believed that the most powerful engine for
            change is a person with the tools to build their own way forward.
          </p>
        </div>
        <ul className="about__values">
          {VALUES.map((v) => (
            <li key={v.title} className="about__value">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
