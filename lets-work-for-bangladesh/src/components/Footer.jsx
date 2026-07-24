import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <span className="navbar__logo" aria-hidden="true" />
          <p className="footer__name">Let&rsquo;s Work for Bangladesh</p>
          <p className="footer__tagline">Skills. Jobs. Dignity.</p>
        </div>

        <nav className="footer__col" aria-label="Explore">
          <h4>Explore</h4>
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#stories">Stories</a>
          <a href="#get-involved">Get Involved</a>
        </nav>

        <nav className="footer__col" aria-label="Support">
          <h4>Support</h4>
          <a href="#get-involved">Donate</a>
          <a href="#get-involved">Volunteer</a>
          <a href="#contact">Partner with us</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer__col">
          <h4>Follow</h4>
          <a href="#top">Facebook</a>
          <a href="#top">Instagram</a>
          <a href="#top">LinkedIn</a>
          <a href="#top">YouTube</a>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {year} Let&rsquo;s Work for Bangladesh. All rights reserved.</p>
        <p>Made with care in Dhaka 🇧🇩</p>
      </div>
    </footer>
  );
}
