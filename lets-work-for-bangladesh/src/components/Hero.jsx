import React from 'react';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <p className="hero__eyebrow">Skills · Jobs · Dignity</p>
        <h1 className="hero__title">
          Let&rsquo;s Work for Bangladesh
        </h1>
        <p className="hero__lead">
          We connect people to opportunity — training youth, empowering women, and
          building livelihoods so every community in Bangladesh can thrive on its
          own strength.
        </p>
        <div className="hero__actions">
          <a href="#get-involved" className="btn">
            Join the Movement
          </a>
          <a href="#programs" className="btn btn--ghost">
            Explore Our Programs
          </a>
        </div>
        <div className="hero__note">
          <span className="hero__dot" /> Working across 24 districts and growing
        </div>
      </div>
    </section>
  );
}
