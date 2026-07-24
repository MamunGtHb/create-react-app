import React from 'react';

const WAYS = [
  {
    title: 'Donate',
    text: 'Fund a scholarship, a micro-grant, or a training seat. Every taka goes toward a livelihood.',
    cta: 'Give today',
  },
  {
    title: 'Volunteer',
    text: 'Mentor a student, teach a skill, or lend your expertise. Your time creates ripples.',
    cta: 'Sign up',
  },
  {
    title: 'Partner',
    text: 'Hire our graduates or co-design a program. Together we scale opportunity faster.',
    cta: 'Work with us',
  },
];

export default function GetInvolved() {
  return (
    <section className="get-involved section" id="get-involved">
      <div className="container">
        <div className="section__head section__head--light">
          <p className="section__eyebrow">Get involved</p>
          <h2 className="section__title">Be part of the work</h2>
          <p className="section__sub">
            Change happens when people show up. Here&rsquo;s how you can.
          </p>
        </div>
        <div className="get-involved__grid">
          {WAYS.map((w) => (
            <div key={w.title} className="involve-card">
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <a href="#contact" className="btn btn--light">
                {w.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
