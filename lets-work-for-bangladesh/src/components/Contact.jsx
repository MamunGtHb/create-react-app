import React, { useState } from 'react';

const EMPTY = { name: '', email: '', interest: 'Donate', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email.';
    if (!form.message.trim()) next.message = 'Tell us a little about how you’d like to help.';
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // In production this would POST to an API endpoint.
      setSubmitted(true);
      setForm(EMPTY);
    }
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="section__eyebrow">Contact us</p>
          <h2 className="section__title">Let&rsquo;s talk</h2>
          <p className="contact__text">
            Whether you want to give, volunteer, or partner, we&rsquo;d love to hear
            from you. Reach out and our team will get back within two working days.
          </p>
          <ul className="contact__details">
            <li>
              <span>Email</span>
              <a href="mailto:hello@letswork-bd.org">hello@letswork-bd.org</a>
            </li>
            <li>
              <span>Phone</span>
              <a href="tel:+8809610000000">+880 961 000 0000</a>
            </li>
            <li>
              <span>Office</span>
              <address>House 42, Road 11, Banani, Dhaka 1213</address>
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          {submitted && (
            <div className="contact__success" role="status">
              Thank you! Your message is on its way — we&rsquo;ll be in touch soon.
            </div>
          )}
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="field__error">{errors.email}</span>}
          </div>
          <div className="field">
            <label htmlFor="interest">I&rsquo;m interested in</label>
            <select
              id="interest"
              name="interest"
              value={form.interest}
              onChange={handleChange}
            >
              <option>Donate</option>
              <option>Volunteer</option>
              <option>Partner</option>
              <option>Enroll in a program</option>
              <option>Something else</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
            />
            {errors.message && (
              <span className="field__error">{errors.message}</span>
            )}
          </div>
          <button type="submit" className="btn">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
