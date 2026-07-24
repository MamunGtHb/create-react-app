import React, { useState } from 'react';

const STORIES = [
  {
    quote:
      'I learned to sew and now run a small tailoring shop with two employees. My daughters go to school because of this work.',
    name: 'Rima Akter',
    role: 'Skills Academy graduate, Rangpur',
  },
  {
    quote:
      'The freelancing course changed everything. I work with clients abroad from my village — something I never imagined possible.',
    name: 'Sabbir Hossain',
    role: 'Digital Freelancing, Sylhet',
  },
  {
    quote:
      'The entrepreneur fund helped me buy equipment and grow my workshop. We now hire four young people from the neighborhood.',
    name: 'Kamal Uddin',
    role: 'Entrepreneur Fund recipient, Khulna',
  },
];

export default function Stories() {
  const [active, setActive] = useState(0);
  const story = STORIES[active];

  return (
    <section className="stories section" id="stories">
      <div className="container stories__inner">
        <p className="section__eyebrow">Stories of change</p>
        <blockquote className="stories__quote">“{story.quote}”</blockquote>
        <div className="stories__author">
          <strong>{story.name}</strong>
          <span>{story.role}</span>
        </div>
        <div className="stories__dots" role="tablist" aria-label="Choose a story">
          {STORIES.map((s, i) => (
            <button
              key={s.name}
              className={`stories__dot ${i === active ? 'is-active' : ''}`}
              aria-label={`Story from ${s.name}`}
              aria-selected={i === active}
              role="tab"
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
