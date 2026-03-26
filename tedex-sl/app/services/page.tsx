// src/app/services/page.tsx
import Navbar from "../../components/Navbar";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Barlow:wght@300;400;500;600&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap');

        .services-root {
          font-family: 'Barlow', sans-serif;
          background-color: #ffffff;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── HERO ── */
        .services-hero {
          position: relative;
          padding: 10rem 0 6rem;
          overflow: hidden;
          background-color: #ffffff;
        }

        .hero-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(180,140,80,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,140,80,0.1) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        .hero-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, #ffffff 100%);
        }

        .hero-inner {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2.5rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: end;
          gap: 4rem;
        }

        .hero-label {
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

        .hero-label::before {
          content: '';
          display: block;
          width: 2rem;
          height: 1px;
          background: #a0722a;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 6vw, 5.5rem);
          font-weight: 300;
          color: #1a1710;
          line-height: 1.05;
          margin: 0 0 1.5rem;
          letter-spacing: -0.01em;
        }

        .hero-title em {
          font-style: italic;
          color: #a0722a;
        }

        .hero-subtitle {
          color: #6b6050;
          font-size: 0.95rem;
          font-weight: 300;
          line-height: 1.8;
          max-width: 36ch;
        }

        .hero-stats {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          align-items: flex-end;
        }

        .stat-item {
          text-align: right;
          position: relative;
          padding-right: 1.5rem;
        }

        .stat-item::after {
          content: '';
          position: absolute;
          right: 0;
          top: 0.4rem;
          bottom: 0.4rem;
          width: 1px;
          background: linear-gradient(to bottom, transparent, #a0722a, transparent);
        }

        .stat-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem;
          font-weight: 300;
          color: #a0722a;
          line-height: 1;
        }

        .stat-label {
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #9a8a75;
          margin-top: 0.3rem;
        }

        .hero-divider {
          max-width: 1200px;
          margin: 4rem auto 0;
          padding: 0 2.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .hero-divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(160,114,42,0.3), transparent);
        }

        .hero-divider-diamond {
          width: 6px;
          height: 6px;
          background: #a0722a;
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        /* ── MANIFESTO STRIP ── */
        .manifesto-strip {
          border-top: 1px solid rgba(160,114,42,0.2);
          border-bottom: 1px solid rgba(160,114,42,0.2);
          padding: 1.8rem 0;
          overflow: hidden;
          white-space: nowrap;
          background: rgba(160,114,42,0.04);
        }

        .manifesto-inner {
          display: inline-flex;
          gap: 4rem;
          animation: marquee 28s linear infinite;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #b89a6a;
        }

        .manifesto-inner span { color: #a0722a; }

        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ── MAIN SERVICES ── */
        .services-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 7rem 2.5rem;
        }

        .section-eyebrow {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .eyebrow-line {
          width: 3rem;
          height: 1px;
          background: #a0722a;
        }

        .eyebrow-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a0722a;
        }

        .section-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 300;
          color: #1a1710;
          margin: 0 0 4rem;
          line-height: 1.1;
        }

        /* ── PRIMARY CARDS ── */
        .primary-cards {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 1.5px;
          background: rgba(160,114,42,0.15);
          border: 1px solid rgba(160,114,42,0.15);
          margin-bottom: 1.5px;
        }

        /* Estilo base compartido por TODAS las tarjetas */
        .primary-card,
        .secondary-card {
          background: #fafaf8;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease, box-shadow 0.4s ease;
        }

        .primary-card { padding: 3.5rem; }
        .secondary-card { padding: 2.5rem; }

        /* Hover idéntico en las 5 tarjetas */
        .primary-card:hover,
        .secondary-card:hover {
          background: #fff8ee;
          box-shadow: inset 0 0 0 1px rgba(160,114,42,0.25);
        }

        /* Línea dorada superior en hover — igual en todas */
        .primary-card::before,
        .secondary-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .primary-card:hover::before,
        .secondary-card:hover::before { transform: scaleX(1); }

        .card-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: 5rem;
          font-weight: 300;
          color: rgba(160,114,42,0.1);
          line-height: 1;
          margin-bottom: -1rem;
          letter-spacing: -0.02em;
          transition: color 0.4s ease;
        }

        .primary-card:hover .card-number { color: rgba(160,114,42,0.2); }

        .card-icon {
          font-size: 2.2rem;
          margin-bottom: 1.5rem;
          display: block;
        }

        .card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.9rem;
          font-weight: 400;
          color: #1a1710;
          margin: 0 0 1rem;
          line-height: 1.2;
        }

        .card-desc {
          color: #6b6050;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.85;
          margin-bottom: 2rem;
          max-width: 46ch;
        }

        .card-features {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .card-features li {
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: #5a4e3e;
          display: flex;
          align-items: center;
          gap: 0.7rem;
          text-transform: uppercase;
        }

        .feature-dot {
          width: 4px;
          height: 4px;
          background: #a0722a;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Accent quote card */
        .accent-card {
          background: linear-gradient(160deg, #fdf5e8 0%, #fafaf8 100%) !important;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .accent-card:hover {
          background: linear-gradient(160deg, #fbefd5 0%, #fff8ee 100%) !important;
        }

        .accent-card-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem;
          font-weight: 300;
          font-style: italic;
          color: #a0722a;
          line-height: 1.5;
          margin-bottom: 1rem;
        }

        .accent-card-sub {
          font-size: 0.8rem;
          color: #9a8a75;
          font-weight: 300;
          line-height: 1.7;
        }

        .accent-ornament {
          font-family: 'Cormorant Garamond', serif;
          font-size: 6rem;
          font-weight: 300;
          color: rgba(160,114,42,0.12);
          line-height: 1;
          user-select: none;
        }

        /* ── SECONDARY ROW ── */
        .secondary-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1.2fr;
          gap: 1.5px;
          background: rgba(160,114,42,0.15);
          border: 1px solid rgba(160,114,42,0.15);
          border-top: none;
        }

        .sc-tag {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 1.2rem;
          display: block;
        }

        .sc-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.45rem;
          font-weight: 400;
          color: #1a1710;
          margin: 0 0 0.8rem;
          line-height: 1.2;
        }

        .sc-desc {
          font-size: 0.83rem;
          color: #6b6050;
          font-weight: 300;
          line-height: 1.75;
        }

        /* Why card — acento suave */
        .why-card {
          background: #fdf5e8 !important;
          border-left: 2px solid #a0722a;
        }

        .why-card:hover {
          background: #fbefd5 !important;
        }

        /* ── CTA ── */
        .cta-section {
          border-top: 1px solid rgba(160,114,42,0.2);
          padding: 6rem 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 4rem;
        }

        .cta-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3.5vw, 3rem);
          font-weight: 300;
          color: #1a1710;
          margin: 0 0 0.8rem;
          line-height: 1.1;
        }

        .cta-sub {
          color: #6b6050;
          font-size: 0.88rem;
          font-weight: 300;
          line-height: 1.7;
          max-width: 50ch;
        }

        .cta-btn {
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
          text-decoration: none;
          white-space: nowrap;
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease;
          cursor: pointer;
          background: transparent;
        }

        .cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #a0722a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .cta-btn:hover { color: #ffffff; }
        .cta-btn:hover::before { transform: scaleX(1); }

        .cta-btn-text { position: relative; }
        .cta-arrow { position: relative; font-size: 1rem; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; gap: 2rem; }
          .hero-stats { flex-direction: row; align-items: flex-start; }
          .stat-item { text-align: left; padding-right: 0; padding-left: 1rem; }
          .stat-item::after { right: auto; left: 0; }
          .primary-cards { grid-template-columns: 1fr; }
          .secondary-row { grid-template-columns: 1fr; }
          .cta-section { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>

      <main className="services-root">
        {/* ── HERO ── */}
        <section className="services-hero">
          <div className="hero-grid-bg" />
          <div className="hero-vignette" />
          <div className="hero-inner">
            <div>
              <div className="hero-label">Servicios profesionales</div>
              <h1 className="hero-title">
                Arte de <em>renovar</em><br />lo que el tiempo<br />ha marcado
              </h1>
              <p className="hero-subtitle">
                Devolvemos la vida a viviendas envejecidas o deterioradas con un enfoque integral:
                diseño nuevo, frescura y estabilidad estructural desde los cimientos hasta el acabado final.
              </p>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">Años de oficio</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">340</div>
                <div className="stat-label">Proyectos completados</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Garantía de acabado</div>
              </div>
            </div>
          </div>
          <div className="hero-divider">
            <div className="hero-divider-line" />
            <div className="hero-divider-diamond" />
            <div className="hero-divider-line" />
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="manifesto-strip">
          <div className="manifesto-inner">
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
                Techos y falsos techos
                <span>◆</span>
                Estabilidad estructural
                <span>◆</span>
                Diseño personalizado
                <span>◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── SERVICES ── */}
        <section className="services-section">
          <div className="section-eyebrow">
            <div className="eyebrow-line" />
            <span className="eyebrow-text">Nuestras especialidades</span>
          </div>
          <h2 className="section-heading">
            Cada proyecto,<br />una transformación completa
          </h2>

          {/* Primary row */}
          <div className="primary-cards">
            <div className="primary-card">
              <div className="card-number">01</div>
              <span className="card-icon">🏛️</span>
              <h3 className="card-title">Reformas Integrales</h3>
              <p className="card-desc">
                Rehabilitamos viviendas antiguas o deterioradas aportando un diseño renovado,
                frescura y estabilidad a la construcción existente. Transformamos por completo el
                espacio para adaptarlo a tu vida actual, respetando la esencia del lugar.
              </p>
              <ul className="card-features">
                <li><span className="feature-dot" />Diseño arquitectónico personalizado</li>
                <li><span className="feature-dot" />Refuerzo y saneamiento estructural</li>
                <li><span className="feature-dot" />Acabados de primera calidad</li>
                <li><span className="feature-dot" />Gestión integral del proyecto</li>
              </ul>
            </div>

            <div className="primary-card accent-card">
              <div className="accent-ornament">"</div>
              <div>
                <p className="accent-card-quote">
                  Cada vivienda envejecida guarda el potencial de convertirse en un hogar excepcional.
                </p>
                <p className="accent-card-sub">
                  Nuestro enfoque combina técnica constructiva contemporánea con el respeto
                  por la historia de cada espacio.
                </p>
              </div>
            </div>
          </div>

          {/* Secondary row */}
          <div className="secondary-row">
            <div className="secondary-card">
              <span className="sc-tag">02 — Suelos & Mobiliario</span>
              <h3 className="sc-title">Parquet, Madera<br />& Armarios</h3>
              <p className="sc-desc">
                Instalación de parquet y suelos de madera natural. Diseñamos y fabricamos
                mobiliario a medida y armarios para optimizar cada rincón con estilo y funcionalidad.
              </p>
              <ul className="card-features" style={{marginTop:'1.5rem'}}>
                <li><span className="feature-dot" />Parquet y tarimas flotantes</li>
                <li><span className="feature-dot" />Mobiliario a medida</li>
                <li><span className="feature-dot" />Armarios y almacenaje</li>
              </ul>
            </div>

            <div className="secondary-card">
              <span className="sc-tag">03 — Tabiquería Seca</span>
              <h3 className="sc-title">Paredes, Techos<br />& Tabiques</h3>
              <p className="sc-desc">
                Instalación de sistemas de tabiquería seca — pladur — para crear paredes,
                techos, tabiques de templadura y falsos techos registrables.
                Soluciones rápidas, limpias y con excelente aislamiento.
              </p>
              <ul className="card-features" style={{marginTop:'1.5rem'}}>
                <li><span className="feature-dot" />Paredes & tabiques interiores</li>
                <li><span className="feature-dot" />Falsos techos registrables</li>
                <li><span className="feature-dot" />Aislamiento térmico & acústico</li>
              </ul>
            </div>

            <div className="secondary-card why-card">
              <span className="sc-tag">¿Por qué elegirnos?</span>
              <h3 className="sc-title">Un único equipo,<br />resultado integral</h3>
              <p className="sc-desc">
                Nos enfocamos en devolver la vida a hogares con un enfoque completo: desde el
                diseño hasta la ejecución, con materiales de primera calidad y técnicas
                modernas. Garantizamos durabilidad, confort y un acabado que supera expectativas.
              </p>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="cta-section">
          <div>
            <h3 className="cta-title">¿Tienes un proyecto<br />en mente?</h3>
            <p className="cta-sub">
              Cuéntanos tu visión. Evaluamos cada caso de forma personalizada y
              te ofrecemos una propuesta sin compromiso.
            </p>
          </div>
          <button className="cta-btn">
            <span className="cta-btn-text">Solicitar presupuesto</span>
            <span className="cta-arrow">→</span>
          </button>
        </div>
      </main>
    </>
  );
}