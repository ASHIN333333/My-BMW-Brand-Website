
import React from "react";
import "./Contact.css";

export default function ContactPage() {
  return (
    <main className="contact">
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <h1 className="hero__title">Let’s talk</h1>
        <p className="hero__subtitle">
          Got a question, a project, or just want to say hi? Drop a message.
        </p>
      </section>

      <section className="grid">
     
        <div className="card card--form">
          <h2 className="card__title">Send a message</h2>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! Your message has been sent.");
            }}
          >
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>

            <div className="field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" type="text" placeholder="How can we help?" />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell us more..." required />
            </div>

            <button className="btn" type="submit">
              <span>Send message</span>
              <svg
                className="btn__icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>
        </div>

        {/* Right: Contact details + social */}
        <div className="stack">
          <div className="card card--info">
            <h2 className="card__title">Contact details</h2>
            <ul className="info">
              <li className="info__item">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.78 19.78 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.15 10.8 19.78 19.78 0 0 1 .08 2.18 2 2 0 0 1 2.06 0h2A2 2 0 0 1 6 1.72c.2.76.48 1.49.84 2.18a2 2 0 0 1-.45 2.18L5.6 7.07a16 16 0 0 0 6.33 6.33l1-1a2 2 0 0 1 2.18-.45c.69.36 1.42.64 2.18.84A2 2 0 0 1 18 15v2a2 2 0 0 1-2 2" fill="currentColor" />
                </svg>
                <span>+91 98765 43210</span>
              </li>
              <li className="info__item">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 4h16a2 2 0 0 1 2 2v.4l-10 6.25L2 6.4V6a2 2 0 0 1 2-2Zm18 5.2v8.8A2 2 0 0 1 20 20H4a2 2 0 0 1-2-2V9.2l10 6.25 10-6.25Z" fill="currentColor" />
                </svg>
                <span>hello@yourbrand.com</span>
              </li>
              <li className="info__item">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5Z" fill="currentColor" />
                </svg>
                <span>Technopark, Thiruvananthapuram, Kerala</span>
              </li>
            </ul>
          </div>

          <div className="card card--social">
            <h2 className="card__title">Find us online</h2>
            <div className="socials">
              <a className="socials__link" href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2H21l-6.51 7.44L22 22h-6.828l-5.15-6.238L3.8 22H1l7.02-8.03L2 2h6.828l4.7 5.78L18.244 2Zm-2.39 18h1.68L7.22 4h-1.7l10.334 16Z"/></svg>
                <span>@yourbrand</span>
              </a>
              <a className="socials__link" href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.94 21H3.56V8.7h3.38V21ZM5.25 7.1A1.9 1.9 0 1 1 5.26 3.3a1.9 1.9 0 0 1 0 3.8ZM21 21h-3.39v-6.5c0-1.55-.55-2.6-1.94-2.6-1.06 0-1.7.72-1.98 1.42-.1.24-.12.56-.12.89V21H9.2V8.7h3.26v1.68c.47-.73 1.33-1.77 3.23-1.77 2.35 0 5.11 1.24 5.11 5.76V21Z"/></svg>
                <span>LinkedIn</span>
              </a>
              <a className="socials__link" href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5Zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5Zm5.75-.75a1.25 1.25 0 1 1 1.25-1.25 1.25 1.25 0 0 1-1.25 1.25Z"/></svg>
                <span>@yourbrand</span>
              </a>
            </div>
          </div>

          <div className="card card--map">
            <h2 className="card__title">Our location</h2>
            <div className="map">
              <div className="map__grid" aria-hidden="true" />
              <p className="map__placeholder">Map placeholder — embed your map iframe here</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
