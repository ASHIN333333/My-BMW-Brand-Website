import React, { useEffect, useRef, useState } from "react";
import "./About.css";

const About = () => {
  // Navbar "magnetic" hover effect (slight downward pull on hover)
  const [hovered, setHovered] = useState(null);

  // Scroll reveal observer
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        }),
      { threshold: 0.15 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="about-page">
  
      <Hero />

    
      <section className="section split" data-reveal>
        <div className="split__image card">
          <img
            src="https://www.bmw-evmautokraft.in/sites/default/files/2023-05/aerodynamic%20mob.png"
            alt="Performance silhouette"
            loading="lazy"
          />
        </div>
        <div className="split__content">
          <h2 className="section__title">Precision meets emotion</h2>
          <p className="muted">
            We obsess over the details—materials, motion, and feel—because the experience is the
            product. Built with performance, tuned for people.
          </p>
          <a className="btn" href="#gallery">
            <span>Explore our craft</span>
            <ArrowIcon />
          </a>
        </div>
      </section>


      <ImageGallery />

  
      <section className="section grid4" data-reveal>
        <h2 className="section__title">Design language</h2>
        <p className="muted">Bold forms. Clean lines. Electric accents.</p>
        <div className="grid4__wrap">
          <figure className="card">
            <img
              src="https://bmw.scene7.com/is/image/BMW/DI23_000189521:4to3?fmt=webp&wid=1024&hei=768"
              alt="Detail 1"
              loading="lazy"
            />
          </figure>
          <figure className="card">
            <img
              src="https://www.bmw.in/content/dam/bmw/marketIN/bmw_in/all-models/m-series/M8-competition/m8-competition-coupe-header.jpg/jcr:content/renditions/cq5dam.resized.img.980.medium.time1664366514873.jpg"
              alt="Detail 2"
              loading="lazy"
            />
          </figure>
          <figure className="card">
            <img
              src="https://bmw.scene7.com/is/image/BMW/g87_stage_dsk_fb?qlt=80&wid=1024&fmt=webp"
              alt="Detail 3"
              loading="lazy"
            />
          </figure>
          <figure className="card">
            <img
              src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1600&auto=format&fit=crop"
              alt="Detail 4"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* Number counters */}
      <Counters />

      {/* Auto full‑bleed image slider */}
      <AutoSlider />

      {/* More button / CTA section */}
      <section className="section cta" data-reveal>
        <h2 className="section__title">Ready for the next lap?</h2>
        <p className="muted">
          Let’s build something that feels inevitable: fast, focused, and unforgettable.
        </p>
        <a className="btn btn--ghost" href="#contact">
          <span>More</span>
          <ArrowIcon />
        </a>
      </section>

      <Footer />
    </div>
  );
}



function Navbar({ hovered, setHovered }) {
  const items = ["About", "Gallery", "Performance", "Careers", "Contact"];
  return (
    <header className="nav">
      <a href="/" className="nav__brand" aria-label="Home">
        <Logo />
        <span>BLACKLINE</span>
      </a>
      <nav className="nav__menu">
        {items.map((label, i) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            className={`nav__link ${hovered === i ? "is-hovered" : ""}`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="nav__text">{label}</span>
            <span className="nav__hoverbar" aria-hidden="true" />
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="about">
      <video
        className="hero__video"
        autoPlay
        playsInline
        muted
        loop
        poster="https://images.unsplash.com/photo-1471479913413-b0e11994a36b?q=80&w=1600&auto=format&fit=crop"
      >
     
        <source src="https://cdn.pixabay.com/video/2025/02/22/260336_large.mp4" type="video/mp4" />
      </video>
      <div className="hero__overlay" />
      <div className="hero__content" data-reveal>
        <h1 className="hero__title">
          Crafted for performance<span className="title__glow">.</span>
        </h1>
        <p className="hero__subtitle">
          A dark, precise aesthetic with electric blue accents. Minimal friction, maximum momentum.
        </p>
        <a className="btn btn--primary" href="#gallery">
          <span>Start exploring</span>
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function ImageGallery() {
  const slides = [
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520975954732-35dd22f475b5?q=80&w=1600&auto=format&fit=crop",
  ];
  const [idx, setIdx] = useState(0);
  const go = (i) => setIdx((i + slides.length) % slides.length);

  return (
    <section className="section gallery" id="gallery" data-reveal>
      <h2 className="section__title">Gallery</h2>
      <div className="gallery__stage card">
        {slides.map((src, i) => (
          <img
            key={src}
            className={`gallery__img ${i === idx ? "is-active" : ""}`}
            src={src}
            alt={`Gallery ${i + 1}`}
            loading="lazy"
          />
        ))}
        <div className="gallery__dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === idx ? "is-active" : ""}`}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counters() {
  const data = [
    { label: "Projects", value: 128 },
    { label: "Clients", value: 42 },
    { label: "Awards", value: 18 },
    { label: "Countries", value: 12 },
  ];
  return (
    <section className="section counters" data-reveal>
      <h2 className="section__title">Momentum by numbers</h2>
      <div className="counters__wrap">
        {data.map((item) => (
          <CounterCard key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}

function CounterCard({ label, value }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            animateCount(0, value, 1200, setVal);
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div className="counter card" ref={ref}>
      <span className="counter__value">{val}</span>
      <span className="counter__label">{label}</span>
    </div>
  );
}

function animateCount(from, to, duration, setter) {
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const ease = 1 - Math.pow(1 - p, 3);
    setter(Math.round(from + (to - from) * ease));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function AutoSlider() {
  const images = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop",
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <section className="section autoslider" data-reveal>
      <h2 className="section__title">Full‑bleed motion</h2>
      <div className="autoslider__frame card">
        {images.map((src, i) => (
          <img
            key={src}
            className={`autoslider__img ${i === idx ? "is-active" : ""}`}
            src={src}
            alt={`Slide ${i + 1}`}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p className="muted">© {new Date().getFullYear()} Ashin. Built with craft. </p>
    </footer>
  );
}

/* ---------------- Icons ---------------- */

function ArrowIcon() {
  return (
    <svg className="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#0b1222" stroke="#1c69d4" strokeWidth="2" />
      <path d="M14 32h36" stroke="#5ab0ff" strokeWidth="2.5" />
      <path d="M32 14v36" stroke="#5ab0ff" strokeWidth="2.5" />
    </svg>
  );
}


export default About;
