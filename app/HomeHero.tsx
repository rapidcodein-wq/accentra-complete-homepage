'use client';

import Image from 'next/image';
import {useEffect, useRef, useState} from 'react';

const slideNames = ['Introduction', 'Tax preparation', 'Accounting and bookkeeping'];
const serviceSlides = [
  {
    name: slideNames[1],
    title: 'Tax prep that’s ready for your review.',
    copy: 'We organize the workpapers, prepare the draft return, and flag open questions. Your firm handles final review and filing.',
    href: '/services/tax-preparation',
    image: '/images/hero-tax-preparation.webp',
    alt: 'Tax professional reviewing workpapers at her desk',
  },
  {
    name: slideNames[2],
    title: 'Close the books with fewer loose ends.',
    copy: 'We reconcile accounts, prepare supporting schedules, and flag the items that need your judgment.',
    href: '/services/accounting-bookkeeping',
    image: '/images/hero-accounting-bookkeeping.webp',
    alt: 'Bookkeeper comparing a bank statement with a ledger on his laptop',
  },
];

export default function HomeHero() {
  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState([0]);

  useEffect(() => {
    setVisited(indices => indices.includes(active) ? indices : [...indices, active]);
  }, [active]);
  const [allowsMotion, setAllowsMotion] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [visible, setVisible] = useState(true);
  const touch = useRef<{x: number; y: number} | null>(null);
  const controls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setAllowsMotion(!motion.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  const rotating = allowsMotion && !hovered && !focused && !touching && visible;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slideNames.length), 8000);
    return () => window.clearTimeout(timer);
  }, [active, rotating]);

  function goTo(index: number) {
    setActive((index + slideNames.length) % slideNames.length);
  }

  return (
    <section
      className="wrap hero-carousel"
      aria-label="Accentra Accounting services"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        event.preventDefault();
        const next = (active + step + slideNames.length) % slideNames.length;
        goTo(next);
        controls.current?.querySelectorAll<HTMLButtonElement>('[data-slide]')[next]?.focus();
      }}
    >
      <div
        className="hero-carousel-slides"
        aria-live={rotating ? 'off' : 'polite'}
        onTouchStart={(event) => {
          setTouching(true);
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? {x: point.clientX, y: point.clientY} : null;
        }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          setTouching(false);
          if (!start) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) >= 45 && Math.abs(dx) > 1.4 * Math.abs(dy)) goTo(active + (dx < 0 ? 1 : -1));
        }}
        onTouchCancel={() => {
          touch.current = null;
          setTouching(false);
        }}
      >
        <div className="hero partner-hero hero-slide" role="group" aria-roledescription="slide" aria-label="1 of 3, Introduction" inert={active !== 0} aria-hidden={active !== 0}>
          <div className="hero-copy">
            <span className="eyebrow">FOR US CPA &amp; ACCOUNTING FIRMS</span>
            <h1>More room for<br/><em>client work.</em></h1>
            <h2>Outsourced accounting for US CPA firms</h2>
            <p>When month-end runs into tax season, we handle bookkeeping, reconciliations, and draft returns in your firm’s workflow. You keep the client relationship and final review.</p>
            <aside>Start with <strong>one client close or one tax prep batch.</strong></aside>
            <div className="hero-actions">
              <a className="button" href="/book-a-meeting">Schedule a Consultation</a>
              <a className="model-link" href="/engagement-model">See how we work</a>
            </div>
          </div>
          <div className="desk-photo">
            <Image src="/images/partner-desk.webp" alt="Accounting professional at a desk with a laptop" width={1448} height={1086} sizes="(max-width: 760px) 100vw, 55vw" fetchPriority="high"/>
          </div>
        </div>
        {serviceSlides.map((slide, index) => (
          <div key={slide.href} className="hero partner-hero hero-slide hero-service-slide" role="group" aria-roledescription="slide" aria-label={`${index + 2} of 3, ${slide.name}`} inert={active !== index + 1} aria-hidden={active !== index + 1}>
            <div className="hero-copy">
              <span className="eyebrow">{slide.name}</span>
              <h2 className="hero-slide-title">{slide.title}</h2>
              <p>{slide.copy}</p>
              <div className="hero-actions"><a className="button" href={slide.href}>Explore {slide.name.toLowerCase()}</a></div>
            </div>
            <div className="desk-photo">
              {(active === index + 1 || visited.includes(index + 1)) && (
                <Image src={slide.image} alt={slide.alt} width={1200} height={900} sizes="(max-width: 760px) 100vw, 55vw" />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="hero-carousel-controls" ref={controls} role="group" aria-label="Slide controls">
        {slideNames.map((name, index) => (
          <button key={name} type="button" className="hero-carousel-dot" data-slide={index} aria-label={`Show ${name.toLowerCase()} slide`} aria-current={active === index ? 'true' : undefined} onClick={() => goTo(index)}>
            <span aria-hidden="true"/>
          </button>
        ))}
      </div>
    </section>
  );
}
