// src/components/Hero.tsx
"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Barlow:wght@300;400;500;600&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap');

        /* ─── RESETS & ROOT ─── */
        .h-root {
          font-family: 'Barlow', sans-serif;
          background: #ffffff;
          overflow-x: hidden;
        }

        /* ─── HERO FULLSCREEN ─── */
        .h-hero {
          position: relative;
          height: 100vh;
          min-height: 680px;
          overflow: hidden;
        }

        .h-hero-img {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center 30%;
          transform: scale(1.04);
          animation: heroZoom 14s ease-out forwards;
        }

        @keyframes heroZoom {
          from { transform: scale(1.04); }
          to   { transform: scale(1); }
        }

        .h-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10,8,4,0.35) 0%,
            rgba(10,8,4,0.1) 45%,
            rgba(10,8,4,0.55) 100%
          );
        }

        .h-hero-content {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 2.5rem 5rem;
          max-width: 1200px;
          margin: 0 auto;
          left: 0; right: 0;
        }

        .h-hero-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #c9a96e;
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 1.4rem;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.2s forwards;
        }

        .h-hero-label::before {
          content: '';
          display: block;
          width: 2rem;
          height: 1px;
          background: #c9a96e;
        }

        .h-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 7vw, 6.5rem);
          font-weight: 300;
          color: #f5ede0;
          line-height: 1.0;
          margin: 0 0 1.8rem;
          opacity: 0;
          animation: fadeUp 0.9s ease 0.4s forwards;
        }

        .h-hero-title em {
          font-style: italic;
          color: #c9a96e;
        }

        .h-hero-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          opacity: 0;
          animation: fadeUp 0.7s ease 0.7s forwards;
        }

        .h-hero-desc {
          font-size: 0.92rem;
          font-weight: 300;
          color: rgba(245,237,224,0.75);
          line-height: 1.8;
          max-width: 42ch;
        }

        .h-hero-ctas {
          display: flex;
          gap: 1rem;
          flex-shrink: 0;
        }

        .h-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          padding: 1rem 2rem;
          background: #a0722a;
          color: #ffffff;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: background 0.3s ease;
          text-decoration: none;
          white-space: nowrap;
        }

        .h-btn-primary:hover { background: #8a6024; }

        .h-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          padding: 1rem 2rem;
          background: transparent;
          color: #f5ede0;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          border: 1px solid rgba(245,237,224,0.4);
          cursor: pointer;
          transition: border-color 0.3s ease, color 0.3s ease;
          text-decoration: none;
          white-space: nowrap;
        }

        .h-btn-outline:hover {
          border-color: #c9a96e;
          color: #c9a96e;
        }

        /* Scroll indicator */
        .h-scroll-ind {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
          opacity: 0;
          animation: fadeIn 1s ease 1.2s forwards;
        }

        .h-scroll-line {
          width: 1px;
          height: 48px;
          background: linear-gradient(to bottom, rgba(201,169,110,0.8), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        .h-scroll-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.58rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(201,169,110,0.7);
          writing-mode: vertical-rl;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        /* ─── MANIFESTO STRIP ─── */
        .h-strip {
          border-top: 1px solid rgba(160,114,42,0.2);
          border-bottom: 1px solid rgba(160,114,42,0.2);
          padding: 1.6rem 0;
          overflow: hidden;
          white-space: nowrap;
          background: rgba(160,114,42,0.04);
        }

        .h-strip-inner {
          display: inline-flex;
          gap: 4rem;
          animation: hmarquee 32s linear infinite;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #b89a6a;
        }

        .h-strip-inner span { color: #a0722a; }

        @keyframes hmarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ─── SHARED SECTION WRAPPER ─── */
        .h-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 7rem 2.5rem;
        }

        .h-section-sm {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2.5rem;
        }

        .h-eyebrow {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .h-eyebrow-line { width: 3rem; height: 1px; background: #a0722a; }

        .h-eyebrow-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a0722a;
        }

        .h-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 300;
          color: #1a1710;
          line-height: 1.1;
          margin: 0 0 3.5rem;
        }

        .h-heading em { font-style: italic; color: #a0722a; }

        /* ─── SHARED CARD ─── */
        .h-card {
          background: #fafaf8;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease, box-shadow 0.4s ease;
        }

        .h-card:hover {
          background: #fff8ee;
          box-shadow: inset 0 0 0 1px rgba(160,114,42,0.25);
        }

        .h-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .h-card:hover::before { transform: scaleX(1); }

        /* ─── STATS BAND ─── */
        .h-stats-band {
          background: #fafaf8;
          border-top: 1px solid rgba(160,114,42,0.15);
          border-bottom: 1px solid rgba(160,114,42,0.15);
        }

        .h-stats-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2.5rem;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5px;
          background: rgba(160,114,42,0.12);
        }

        .h-stat {
          background: #fafaf8;
          padding: 3rem 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .h-stat:hover { background: #fff8ee; }

        .h-stat::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, transparent, #a0722a, transparent);
          transform: scaleY(0);
          transition: transform 0.4s ease;
        }

        .h-stat:hover::before { transform: scaleY(1); }

        .h-stat-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.5rem;
          font-weight: 300;
          color: #a0722a;
          line-height: 1;
          margin-bottom: 0.4rem;
        }

        .h-stat-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #9a8a75;
        }

        /* ─── ABOUT SPLIT ─── */
        .h-about {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5px;
          background: rgba(160,114,42,0.12);
          border: 1px solid rgba(160,114,42,0.12);
        }

        .h-about-img-col {
          position: relative;
          min-height: 520px;
          overflow: hidden;
        }

        .h-about-img {
          position: absolute;
          inset: 0;
          background-image: url('https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=900');
          background-size: cover;
          background-position: center;
          transition: transform 0.6s ease;
        }

        .h-about-img-col:hover .h-about-img { transform: scale(1.03); }

        .h-about-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,8,4,0.35) 0%, transparent 60%);
        }

        .h-about-text-col {
          background: #fafaf8;
          padding: 4rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .h-about-text-col:hover { background: #fff8ee; }

        .h-about-text-col::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .h-about-text-col:hover::before { transform: scaleX(1); }

        .h-about-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.6rem;
          font-weight: 300;
          font-style: italic;
          color: #a0722a;
          line-height: 1.5;
          margin-bottom: 1.5rem;
          padding-left: 1.2rem;
          border-left: 2px solid rgba(160,114,42,0.3);
        }

        .h-about-body {
          font-size: 0.88rem;
          font-weight: 300;
          color: #6b6050;
          line-height: 1.9;
          margin-bottom: 2rem;
        }

        .h-about-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .h-about-list li {
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: #5a4e3e;
          display: flex;
          align-items: center;
          gap: 0.7rem;
          text-transform: uppercase;
        }

        .h-dot {
          width: 4px; height: 4px;
          background: #a0722a;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* ─── SERVICES GRID ─── */
        .h-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5px;
          background: rgba(160,114,42,0.12);
          border: 1px solid rgba(160,114,42,0.12);
        }

        .h-service-card {
          padding: 3rem 2.5rem;
        }

        .h-service-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 4rem;
          font-weight: 300;
          color: rgba(160,114,42,0.1);
          line-height: 1;
          margin-bottom: -0.8rem;
          transition: color 0.4s ease;
        }

        .h-card:hover .h-service-num { color: rgba(160,114,42,0.2); }

        .h-service-icon {
          font-size: 2rem;
          margin-bottom: 1.2rem;
          display: block;
        }

        .h-service-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.55rem;
          font-weight: 400;
          color: #1a1710;
          margin: 0 0 0.8rem;
          line-height: 1.2;
        }

        .h-service-desc {
          font-size: 0.83rem;
          font-weight: 300;
          color: #6b6050;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .h-service-link {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #a0722a;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          transition: gap 0.3s ease;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
        }

        .h-service-link:hover { gap: 0.9rem; }

        /* ─── PROCESS STEPS ─── */
        .h-process {
          background: #fafaf8;
          border-top: 1px solid rgba(160,114,42,0.12);
          border-bottom: 1px solid rgba(160,114,42,0.12);
        }

        .h-process-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 6rem 2.5rem;
        }

        .h-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5px;
          background: rgba(160,114,42,0.12);
          border: 1px solid rgba(160,114,42,0.12);
          margin-top: 3.5rem;
        }

        .h-step {
          background: #fafaf8;
          padding: 2.5rem 2rem;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .h-step:hover { background: #fff8ee; }

        .h-step::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .h-step:hover::before { transform: scaleX(1); }

        .h-step-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 4rem;
          font-weight: 300;
          color: rgba(160,114,42,0.12);
          line-height: 1;
          margin-bottom: 0.8rem;
          transition: color 0.4s ease;
        }

        .h-step:hover .h-step-num { color: rgba(160,114,42,0.25); }

        .h-step-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          font-weight: 400;
          color: #1a1710;
          margin: 0 0 0.6rem;
        }

        .h-step-desc {
          font-size: 0.8rem;
          font-weight: 300;
          color: #6b6050;
          line-height: 1.7;
        }

        /* ─── TESTIMONIAL ─── */
        .h-testimonial-band {
          background: #1a1710;
          padding: 6rem 2.5rem;
        }

        .h-testimonial-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 5rem;
          align-items: center;
        }

        .h-testimonial-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 1rem;
          display: block;
        }

        .h-testimonial-side-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.4rem;
          font-weight: 300;
          color: #f0ead8;
          line-height: 1.2;
        }

        .h-testimonial-side-title em {
          font-style: italic;
          color: #c9a96e;
        }

        .h-testimonials-col {
          display: flex;
          flex-direction: column;
          gap: 1.5px;
          background: rgba(201,169,110,0.1);
          border: 1px solid rgba(201,169,110,0.1);
        }

        .h-testimonial-item {
          background: rgba(255,255,255,0.03);
          padding: 2.2rem 2.5rem;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .h-testimonial-item:hover { background: rgba(255,255,255,0.06); }

        .h-testimonial-item::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .h-testimonial-item:hover::before { transform: scaleX(1); }

        .h-testimonial-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 300;
          font-style: italic;
          color: #c9a96e;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .h-testimonial-author {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #5a5448;
        }

        /* ─── CTA BAND ─── */
        .h-cta-band {
          background: #fdf5e8;
          border-top: 1px solid rgba(160,114,42,0.2);
          border-bottom: 1px solid rgba(160,114,42,0.2);
        }

        .h-cta-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 6rem 2.5rem;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 4rem;
        }

        .h-cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 300;
          color: #1a1710;
          margin: 0 0 0.8rem;
          line-height: 1.1;
        }

        .h-cta-title em { font-style: italic; color: #a0722a; }

        .h-cta-sub {
          font-size: 0.88rem;
          font-weight: 300;
          color: #6b6050;
          line-height: 1.7;
          max-width: 48ch;
        }

        .h-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem 2.6rem;
          border: 1px solid rgba(160,114,42,0.6);
          color: #a0722a;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease;
          cursor: pointer;
          background: transparent;
        }

        .h-cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #a0722a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .h-cta-btn:hover { color: #ffffff; }
        .h-cta-btn:hover::before { transform: scaleX(1); }
        .h-cta-btn span { position: relative; }

        /* ─── FOOTER STRIP ─── */
        .h-footer-strip {
          border-top: 1px solid rgba(160,114,42,0.15);
          padding: 2rem 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .h-footer-copy {
          font-size: 0.75rem;
          color: #9a8a75;
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        .h-footer-diamond {
          width: 5px; height: 5px;
          background: rgba(160,114,42,0.4);
          transform: rotate(45deg);
        }

        /* ─── ANIMATIONS ─── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 1024px) {
          .h-stats-inner { grid-template-columns: repeat(2, 1fr); }
          .h-services-grid { grid-template-columns: 1fr 1fr; }
          .h-steps { grid-template-columns: 1fr 1fr; }
          .h-about { grid-template-columns: 1fr; }
          .h-about-img-col { min-height: 320px; }
          .h-testimonial-inner { grid-template-columns: 1fr; gap: 2.5rem; }
          .h-cta-inner { grid-template-columns: 1fr; gap: 2rem; }
        }

        @media (max-width: 680px) {
          .h-stats-inner { grid-template-columns: 1fr 1fr; }
          .h-services-grid { grid-template-columns: 1fr; }
          .h-steps { grid-template-columns: 1fr; }
          .h-hero-row { flex-direction: column; align-items: flex-start; }
          .h-hero-ctas { flex-direction: column; }
          .h-footer-strip { flex-direction: column; text-align: center; }
        }
      `}</style>

      <div className="h-root">

        {/* ══════════════════════════════════════
            1. HERO FULLSCREEN
        ══════════════════════════════════════ */}
        <section className="h-hero">
          <div className="h-hero-img" />
          <div className="h-hero-overlay" />

          <div className="h-hero-content">
            <div className="h-hero-label">Estudio de Reformas & Construcción — Barcelona</div>

            <h1 className="h-hero-title">
              Devolvemos la <em>vida</em><br />
              a cada espacio<br />
              que el tiempo marcó
            </h1>

            <div className="h-hero-row">
              <p className="h-hero-desc">
                Reformas integrales, parquet, tabiquería seca y mobiliario a medida.
                Transformamos viviendas envejecidas en hogares modernos, funcionales y llenos de frescura.
              </p>
            
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="h-scroll-ind">
            <span className="h-scroll-label">Scroll</span>
            <div className="h-scroll-line" />
          </div>
        </section>

        {/* ══════════════════════════════════════
            2. MARQUEE STRIP
        ══════════════════════════════════════ */}
        <div className="h-strip">
          <div className="h-strip-inner">
            {[...Array(2)].map((_, i) => (
              <span key={i} style={{display:'inline-flex', gap:'4rem', alignItems:'center'}}>
                Reformas integrales
                <span>◆</span>
                Suelos de parquet
                <span>◆</span>
                Tabiquería seca
                <span>◆</span>
                Mobiliario a medida
                <span>◆</span>
                Armarios empotrados
                <span>◆</span>
                Techos & falsos techos
                <span>◆</span>
                Estabilidad estructural
                <span>◆</span>
                Diseño personalizado
                <span>◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            3. STATS BAND
        ══════════════════════════════════════ */}
        <div className="h-stats-band">
          <div className="h-stats-inner">
            {[
              { num: '15+',  label: 'Años de oficio' },
              { num: '340',  label: 'Proyectos completados' },
              { num: '98%',  label: 'Clientes satisfechos' },
              { num: '100%', label: 'Garantía de acabado' },
            ].map((s, i) => (
              <div key={i} className="h-stat">
                <div className="h-stat-number">{s.num}</div>
                <div className="h-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            4. ABOUT SPLIT
        ══════════════════════════════════════ */}
        <section className="h-section">
          <div className="h-eyebrow">
            <div className="h-eyebrow-line" />
            <span className="h-eyebrow-text">Quiénes somos</span>
          </div>
          <h2 className="h-heading">
            Más de una década<br />transformando <em>hogares</em>
          </h2>

          <div className="h-about">
            <div className="h-about-img-col">
              <div className="h-about-img" />
              <div className="h-about-img-overlay" />
            </div>
            <div className="h-about-text-col">
              <p className="h-about-quote">
                Cada vivienda envejecida guarda el potencial de convertirse en un hogar excepcional.
              </p>
              <p className="h-about-body">
                Somos un equipo especializado en la rehabilitación y reforma de viviendas antiguas o deterioradas.
                Nuestro enfoque integral combina diseño moderno con técnica constructiva sólida, devolviendo frescura
                y estabilidad a cada espacio que tocamos.
              </p>
              <p className="h-about-body">
                Desde la instalación de parquet y suelos de madera natural hasta la tabiquería seca con pladur,
                el mobiliario a medida y los armarios empotrados — controlamos cada detalle para garantizar
                un resultado que supere tus expectativas.
              </p>
              <ul className="h-about-list">
                <li><span className="h-dot" />Equipo propio, sin intermediarios</li>
                <li><span className="h-dot" />Materiales de primera calidad</li>
                <li><span className="h-dot" />Presupuesto detallado sin compromiso</li>
                <li><span className="h-dot" />Garantía en todos los trabajos</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            5. SERVICES GRID
        ══════════════════════════════════════ */}
        <section className="h-section-sm" style={{paddingTop:0}}>
          <div className="h-eyebrow">
            <div className="h-eyebrow-line" />
            <span className="h-eyebrow-text">Nuestros servicios</span>
          </div>
          <h2 className="h-heading">
            Todo lo que tu hogar<br /><em>necesita</em>, en un solo equipo
          </h2>

          <div className="h-services-grid">
            {[
              {
                num: '01', icon: '🏛️',
                title: 'Reformas Integrales',
                desc: 'Rehabilitamos viviendas antiguas o deterioradas aportando diseño renovado, frescura y estabilidad estructural desde los cimientos hasta el acabado final.',
              },
              {
                num: '02', icon: '🪵',
                title: 'Suelos & Parquet',
                desc: 'Instalación de parquet y suelos de madera natural con acabados de alta calidad. Tarimas flotantes, madera maciza y todo tipo de superficies.',
              },
              {
                num: '03', icon: '🧱',
                title: 'Tabiquería Seca',
                desc: 'Sistemas de pladur para paredes, tabiques de templadura y falsos techos registrables. Soluciones limpias con excelente aislamiento térmico y acústico.',
              },
              {
                num: '04', icon: '🪑',
                title: 'Mobiliario a Medida',
                desc: 'Diseñamos y fabricamos muebles personalizados adaptados a cada espacio. Funcionalidad y estética de la mano para optimizar cada rincón.',
              },
              {
                num: '05', icon: '🚪',
                title: 'Armarios Empotrados',
                desc: 'Sistemas de almacenaje inteligentes que aprovechan al máximo el espacio disponible. Diseño personalizado y acabados de primera categoría.',
              },
              {
                num: '06', icon: '🏠',
                title: 'Techos & Falsos Techos',
                desc: 'Instalación de techos registrables, falsos techos decorativos y soluciones de iluminación integrada para dar una nueva dimensión a cada estancia.',
              },
            ].map((s, i) => (
              <div key={i} className="h-card h-service-card">
                <div className="h-service-num">{s.num}</div>
                <span className="h-service-icon">{s.icon}</span>
                <h3 className="h-service-title">{s.title}</h3>
                <p className="h-service-desc">{s.desc}</p>
                <button className="h-service-link">
                  <span>Ver más</span>
                  <span>→</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            6. PROCESS STEPS
        ══════════════════════════════════════ */}
        <div className="h-process">
          <div className="h-process-inner">
            <div className="h-eyebrow">
              <div className="h-eyebrow-line" />
              <span className="h-eyebrow-text">Cómo trabajamos</span>
            </div>
            <h2 className="h-heading">
              Un proceso claro,<br /><em>sin sorpresas</em>
            </h2>

            <div className="h-steps">
              {[
                { num:'01', title:'Consulta inicial', desc:'Visitamos tu vivienda, escuchamos tus necesidades y evaluamos el estado del espacio sin ningún compromiso.' },
                { num:'02', title:'Diseño & presupuesto', desc:'Elaboramos una propuesta de diseño detallada con presupuesto transparente, desglosado partida por partida.' },
                { num:'03', title:'Ejecución', desc:'Nuestro equipo propio inicia los trabajos con plazos pactados, materiales acordados y seguimiento continuo.' },
                { num:'04', title:'Entrega & garantía', desc:'Revisamos contigo cada detalle antes de la entrega. Todos los trabajos cuentan con garantía por escrito.' },
              ].map((step, i) => (
                <div key={i} className="h-step">
                  <div className="h-step-num">{step.num}</div>
                  <h3 className="h-step-title">{step.title}</h3>
                  <p className="h-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            7. TESTIMONIALS (dark)
        ══════════════════════════════════════ */}
        <div className="h-testimonial-band">
          <div className="h-testimonial-inner">
            <div>
              <span className="h-testimonial-label">Lo que dicen nuestros clientes</span>
              <h2 className="h-testimonial-side-title">
                Resultados que<br /><em>hablan por sí solos</em>
              </h2>
            </div>
            <div className="h-testimonials-col">
              {[
                {
                  quote: 'Transformaron nuestra casa de los años 70 en un hogar completamente nuevo. El parquet y la tabiquería quedaron impecables. Repetiremos sin duda.',
                  author: 'María G. — Hospitalet de Llobregat',
                },
                {
                  quote: 'Profesionales de verdad. Cumplieron plazos, presupuesto y el resultado fue exactamente lo que habíamos imaginado. El mobiliario a medida es espectacular.',
                  author: 'Carlos M. — Barcelona',
                },
                {
                  quote: 'Hicieron la reforma integral de nuestro piso. Desde el primer día, todo fue claro y sin sorpresas. La atención personalizada marca la diferencia.',
                  author: 'Laura P. — L\'Hospitalet',
                },
              ].map((t, i) => (
                <div key={i} className="h-testimonial-item">
                  <p className="h-testimonial-quote">"{t.quote}"</p>
                  <span className="h-testimonial-author">{t.author}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            8. CTA BAND
        ══════════════════════════════════════ */}
        <div className="h-cta-band">
          <div className="h-cta-inner">
            <div>
              <h2 className="h-cta-title">
                ¿Listo para <em>transformar</em><br />tu vivienda?
              </h2>
              <p className="h-cta-sub">
                Cuéntanos tu proyecto. Evaluamos cada caso de forma personalizada
                y te ofrecemos una propuesta detallada sin ningún compromiso.
              </p>
            </div>
            <button className="h-cta-btn">
              <span>Solicitar presupuesto</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* ══════════════════════════════════════
            9. FOOTER STRIP
        ══════════════════════════════════════ */}
        <div className="h-footer-strip">
          <span className="h-footer-copy">© 2024 TEDEX Construcciones · Todos los derechos reservados</span>
          <div className="h-footer-diamond" />
          <span className="h-footer-copy">Hospitalet – Barcelona, España</span>
        </div>

      </div>
    </>
  );
}