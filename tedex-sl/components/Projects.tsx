// src/app/projects/page.tsx
"use client";

import { useState } from "react";

const categorias = ["Todos", "Reformas Integrales", "Parquet & Suelos", "Tabiquería Seca", "Mobiliario", "Techos"];

const proyectos = [
  {
    titulo: "Reforma integral en Hospitalet",
    descripcion: "Rehabilitación completa de vivienda de los años 70. Nueva distribución, parquet en toda la superficie, tabiquería seca y cocina a medida. El resultado: un hogar completamente renovado manteniendo la esencia del espacio.",
    categoria: "Reformas Integrales",
    ubicacion: "Hospitalet de Llobregat, Barcelona",
    año: "2024",
    m2: "87 m²",
    imagen: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Parquet de roble natural",
    descripcion: "Instalación de tarima flotante de roble natural con acabado satinado en vivienda residencial de lujo. Preparación de base, colocación y acabado final con lacado.",
    categoria: "Parquet & Suelos",
    ubicacion: "Sarrià-Sant Gervasi, Barcelona",
    año: "2024",
    m2: "120 m²",
    imagen: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Tabiquería y falso techo",
    descripcion: "División de estudio en dos habitaciones mediante tabiques de pladur con aislamiento acústico. Falso techo registrable con iluminación LED integrada en toda la vivienda.",
    categoria: "Tabiquería Seca",
    ubicacion: "Eixample, Barcelona",
    año: "2023",
    m2: "64 m²",
    imagen: "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Armario vestidor a medida",
    descripcion: "Diseño y fabricación de vestidor empotrado para dormitorio principal. Sistema modular con cajones, zapatero, zona colgador doble altura y espejo interior con iluminación.",
    categoria: "Mobiliario",
    ubicacion: "Gràcia, Barcelona",
    año: "2024",
    m2: "12 m²",
    imagen: "https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Reforma de piso años 60",
    descripcion: "Reforma integral de piso antiguo. Demolición de tabiques originales, nueva distribución abierta, instalación de suelo de madera, tabiquería seca y acabados modernos en toda la vivienda.",
    categoria: "Reformas Integrales",
    ubicacion: "Les Corts, Barcelona",
    año: "2023",
    m2: "95 m²",
    imagen: "https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Cocina a medida con isla",
    descripcion: "Diseño, fabricación e instalación de cocina completa con isla central. Muebles lacados en blanco mate, encimera de cuarzo, iluminación bajo mueble y campana integrada.",
    categoria: "Mobiliario",
    ubicacion: "Sant Martí, Barcelona",
    año: "2024",
    m2: "22 m²",
    imagen: "https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Falso techo decorativo",
    descripcion: "Instalación de falso techo de escayola con molduras perimetrales y roseta central en salón de vivienda clásica. Integración de puntos de luz empotrados y efecto casetonado.",
    categoria: "Techos",
    ubicacion: "Nou Barris, Barcelona",
    año: "2023",
    m2: "45 m²",
    imagen: "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "Suelo técnico en oficina",
    descripcion: "Instalación de suelo técnico elevado con acabado de madera para oficina corporativa. Paso de instalaciones bajo el pavimento, acceso registrable y acabado uniforme.",
    categoria: "Parquet & Suelos",
    ubicacion: "Poblenou, Barcelona",
    año: "2023",
    m2: "200 m²",
    imagen: "https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    titulo: "División de local comercial",
    descripcion: "Tabiquería seca para dividir local comercial en dos espacios independientes. Aislamiento acústico certificado, puertas de paso y acabados pintados listos para uso.",
    categoria: "Tabiquería Seca",
    ubicacion: "Sants, Barcelona",
    año: "2024",
    m2: "110 m²",
    imagen: "https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

export default function ProjectsPage() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filtrados = categoriaActiva === "Todos"
    ? proyectos
    : proyectos.filter(p => p.categoria === categoriaActiva);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Barlow:wght@300;400;500;600&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap');

        .proj-root {
          font-family: 'Barlow', sans-serif;
          background: #ffffff;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── HERO ── */
        .proj-hero {
          position: relative;
          padding: 10rem 0 5.5rem;
          overflow: hidden;
          background: #ffffff;
        }

        .proj-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(180,140,80,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,140,80,0.1) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        .proj-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, #ffffff 100%);
        }

        .proj-hero-inner {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2.5rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: end;
          gap: 4rem;
        }

        .proj-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 1.2rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }

        .proj-label::before {
          content: '';
          display: block;
          width: 2rem;
          height: 1px;
          background: #a0722a;
        }

        .proj-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 300;
          color: #1a1710;
          line-height: 1.05;
          margin: 0 0 1.2rem;
        }

        .proj-hero-title em {
          font-style: italic;
          color: #a0722a;
        }

        .proj-hero-sub {
          color: #6b6050;
          font-size: 0.95rem;
          font-weight: 300;
          line-height: 1.8;
          max-width: 38ch;
        }

        .proj-hero-count {
          text-align: right;
        }

        .proj-hero-count-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 6rem;
          font-weight: 300;
          color: rgba(160,114,42,0.12);
          line-height: 1;
        }

        .proj-hero-count-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #9a8a75;
          margin-top: -0.5rem;
        }

        .proj-divider {
          max-width: 1200px;
          margin: 3.5rem auto 0;
          padding: 0 2.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .proj-divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(160,114,42,0.3), transparent);
        }

        .proj-divider-diamond {
          width: 6px; height: 6px;
          background: #a0722a;
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        /* ── STRIP ── */
        .proj-strip {
          border-top: 1px solid rgba(160,114,42,0.2);
          border-bottom: 1px solid rgba(160,114,42,0.2);
          padding: 1.6rem 0;
          overflow: hidden;
          white-space: nowrap;
          background: rgba(160,114,42,0.04);
        }

        .proj-strip-inner {
          display: inline-flex;
          gap: 4rem;
          animation: pmarquee 30s linear infinite;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #b89a6a;
        }

        .proj-strip-inner span { color: #a0722a; }

        @keyframes pmarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ── FILTER BAR ── */
        .proj-filter-wrap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3.5rem 2.5rem 0;
        }

        .proj-filter-eyebrow {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .proj-eyebrow-line { width: 3rem; height: 1px; background: #a0722a; }

        .proj-eyebrow-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a0722a;
        }

        .proj-filter-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 3.5rem;
        }

        .proj-filter-btn {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 0.6rem 1.4rem;
          border: 1px solid rgba(160,114,42,0.25);
          background: transparent;
          color: #9a8a75;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease, border-color 0.3s ease;
        }

        .proj-filter-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #a0722a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }

        .proj-filter-btn:hover,
        .proj-filter-btn.active {
          color: #ffffff;
          border-color: #a0722a;
        }

        .proj-filter-btn:hover::before,
        .proj-filter-btn.active::before {
          transform: scaleX(1);
        }

        .proj-filter-btn span { position: relative; }

        /* ── GRID ── */
        .proj-grid-wrap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2.5rem 7rem;
        }

        .proj-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5px;
          background: rgba(160,114,42,0.12);
          border: 1px solid rgba(160,114,42,0.12);
        }

        /* ── CARD ── */
        .proj-card {
          background: #fafaf8;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: background 0.4s ease, box-shadow 0.4s ease;
        }

        .proj-card:hover {
          background: #fff8ee;
          box-shadow: inset 0 0 0 1px rgba(160,114,42,0.25);
        }

        .proj-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
          z-index: 2;
        }

        .proj-card:hover::before { transform: scaleX(1); }

        /* Image container */
        .proj-card-img-wrap {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .proj-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
          display: block;
        }

        .proj-card:hover .proj-card-img {
          transform: scale(1.06);
        }

        /* Category pill on image */
        .proj-card-cat {
          position: absolute;
          bottom: 0.9rem;
          left: 1rem;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.58rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          background: rgba(10,8,4,0.7);
          color: #c9a96e;
          padding: 0.35rem 0.8rem;
          backdrop-filter: blur(4px);
          z-index: 1;
        }

        /* Meta row on image */
        .proj-card-meta {
          position: absolute;
          bottom: 0.9rem;
          right: 1rem;
          display: flex;
          gap: 0.5rem;
          z-index: 1;
        }

        .proj-meta-chip {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.56rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          background: rgba(10,8,4,0.55);
          color: rgba(245,237,224,0.8);
          padding: 0.3rem 0.6rem;
          backdrop-filter: blur(4px);
        }

        /* Card body */
        .proj-card-body {
          padding: 1.8rem 2rem 2rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .proj-card-location {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 0.5rem;
          display: block;
        }

        .proj-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.35rem;
          font-weight: 400;
          color: #1a1710;
          margin: 0 0 0.8rem;
          line-height: 1.2;
        }

        .proj-card-desc {
          font-size: 0.81rem;
          font-weight: 300;
          color: #6b6050;
          line-height: 1.8;
          flex: 1;
          margin-bottom: 1.4rem;
        }

        .proj-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1rem;
          border-top: 1px solid rgba(160,114,42,0.12);
        }

        .proj-card-year {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1rem;
          font-weight: 300;
          color: rgba(160,114,42,0.5);
        }

        .proj-card-arrow {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #a0722a;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: gap 0.3s ease;
        }

        .proj-card:hover .proj-card-arrow { gap: 0.8rem; }

        /* ── EMPTY STATE ── */
        .proj-empty {
          grid-column: 1 / -1;
          padding: 5rem 2rem;
          text-align: center;
          background: #fafaf8;
        }

        .proj-empty-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.8rem;
          font-weight: 300;
          color: #1a1710;
          margin-bottom: 0.5rem;
        }

        .proj-empty-sub {
          font-size: 0.85rem;
          color: #9a8a75;
          font-weight: 300;
        }

        /* ── CTA ── */
        .proj-cta {
          border-top: 1px solid rgba(160,114,42,0.15);
          background: #fdf5e8;
        }

        .proj-cta-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2.5rem;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 4rem;
        }

        .proj-cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 300;
          color: #1a1710;
          margin: 0 0 0.7rem;
          line-height: 1.1;
        }

        .proj-cta-title em { font-style: italic; color: #a0722a; }

        .proj-cta-sub {
          font-size: 0.88rem;
          font-weight: 300;
          color: #6b6050;
          line-height: 1.7;
          max-width: 46ch;
        }

        .proj-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1.1rem 2.4rem;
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

        .proj-cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #a0722a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .proj-cta-btn:hover { color: #ffffff; }
        .proj-cta-btn:hover::before { transform: scaleX(1); }
        .proj-cta-btn span { position: relative; }

        /* ── FOOTER ── */
        .proj-footer {
          border-top: 1px solid rgba(160,114,42,0.15);
          padding: 2rem 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .proj-footer-copy {
          font-size: 0.75rem;
          color: #9a8a75;
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        .proj-footer-diamond {
          width: 5px; height: 5px;
          background: rgba(160,114,42,0.4);
          transform: rotate(45deg);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .proj-grid { grid-template-columns: 1fr 1fr; }
          .proj-hero-inner { grid-template-columns: 1fr; gap: 1.5rem; }
          .proj-hero-count { text-align: left; }
          .proj-cta-inner { grid-template-columns: 1fr; gap: 2rem; }
        }

        @media (max-width: 640px) {
          .proj-grid { grid-template-columns: 1fr; }
          .proj-footer { flex-direction: column; text-align: center; }
        }
      `}</style>

      <main className="proj-root">

        {/* ── HERO ── */}
        <section className="proj-hero">
          <div className="proj-grid-bg" />
          <div className="proj-vignette" />
          <div className="proj-hero-inner">
            <div>
              <div className="proj-label">Portafolio de trabajos</div>
              <h1 className="proj-hero-title">
                Proyectos que<br /><em>hablan</em> por sí solos
              </h1>
              <p className="proj-hero-sub">
                Cada reforma es una historia de transformación. Aquí documentamos los espacios
                que hemos devuelto a la vida con diseño, técnica y dedicación.
              </p>
            </div>
            <div className="proj-hero-count">
              <div className="proj-hero-count-num">{proyectos.length}</div>
              <div className="proj-hero-count-label">Proyectos documentados</div>
            </div>
          </div>
          <div className="proj-divider">
            <div className="proj-divider-line" />
            <div className="proj-divider-diamond" />
            <div className="proj-divider-line" />
          </div>
        </section>

        {/* ── STRIP ── */}
        <div className="proj-strip">
          <div className="proj-strip-inner">
            {[...Array(2)].map((_, i) => (
              <span key={i} style={{display:'inline-flex', gap:'4rem', alignItems:'center'}}>
                Reforma integral
                <span>◆</span>
                Parquet & suelos
                <span>◆</span>
                Tabiquería seca
                <span>◆</span>
                Mobiliario a medida
                <span>◆</span>
                Armarios empotrados
                <span>◆</span>
                Falsos techos
                <span>◆</span>
                Barcelona & alrededores
                <span>◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── FILTER + GRID ── */}
        <div className="proj-filter-wrap">
          <div className="proj-filter-eyebrow">
            <div className="proj-eyebrow-line" />
            <span className="proj-eyebrow-text">Filtrar por categoría</span>
          </div>
          <div className="proj-filter-row">
            {categorias.map(cat => (
              <button
                key={cat}
                className={`proj-filter-btn${categoriaActiva === cat ? ' active' : ''}`}
                onClick={() => setCategoriaActiva(cat)}
              >
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="proj-grid-wrap">
          <div className="proj-grid">
            {filtrados.length === 0 ? (
              <div className="proj-empty">
                <p className="proj-empty-title">Sin proyectos en esta categoría</p>
                <p className="proj-empty-sub">Prueba con otra categoría o selecciona "Todos"</p>
              </div>
            ) : (
              filtrados.map((p, i) => (
                <div
                  key={i}
                  className="proj-card"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Image */}
                  <div className="proj-card-img-wrap">
                    <img
                      src={p.imagen}
                      alt={p.titulo}
                      className="proj-card-img"
                    />
                    <span className="proj-card-cat">{p.categoria}</span>
                    <div className="proj-card-meta">
                      <span className="proj-meta-chip">{p.m2}</span>
                      <span className="proj-meta-chip">{p.año}</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="proj-card-body">
                    <span className="proj-card-location">📍 {p.ubicacion}</span>
                    <h2 className="proj-card-title">{p.titulo}</h2>
                    <p className="proj-card-desc">{p.descripcion}</p>
                    <div className="proj-card-footer">
                      <span className="proj-card-year">{p.año}</span>
                      <span className="proj-card-arrow">
                        Ver proyecto <span>→</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── CTA ── */}
        <div className="proj-cta">
          <div className="proj-cta-inner">
            <div>
              <h2 className="proj-cta-title">
                ¿Tu vivienda podría ser<br />el <em>próximo proyecto</em>?
              </h2>
              <p className="proj-cta-sub">
                Cuéntanos qué tienes en mente. Evaluamos cada caso de forma personalizada
                y te ofrecemos una propuesta detallada sin compromiso.
              </p>
            </div>
            <button className="proj-cta-btn">
              <span>Solicitar presupuesto</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div className="proj-footer">
          <span className="proj-footer-copy">© 2024 TEDEX Construcciones · Todos los derechos reservados</span>
          <div className="proj-footer-diamond" />
          <span className="proj-footer-copy">Hospitalet – Barcelona, España</span>
        </div>

      </main>
    </>
  );
}