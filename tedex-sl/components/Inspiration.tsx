"use client";

export default function Inspiration() {

  const historia = `Hace un tiempo, nosotros, que vivíamos en Bolivia, un país rico en naturaleza y madera, un buen día uno de nuestros hijos salió para España. En España, aprendimos sobre construcción. Una vez que lo hicimos, nos especializamos, y a partir de ahí, dedicamos nuestra vida a crear viviendas, reformas e instalaciones para cualquier hogar. La finalidad de este proyecto es construir caminos hacia una vivienda estable y cómoda, en un momento en que el acceso al suelo es cada vez más escaso. Así, Caminos Sobre las Nubes nació con el propósito de llevar estabilidad y confort a cada hogar.`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=Barlow:wght@300;400;500;600&family=Barlow+Condensed:wght@300;400;600&display=swap');

        .i-root {
          font-family: 'Barlow', sans-serif;
          background: #ffffff;
          min-height: 100vh;
        }

        /* HERO */
        .i-hero {
          padding: 10rem 2rem 5rem;
          text-align: center;
          position: relative;
        }

        .i-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 300;
          color: #1a1710;
          line-height: 1.1;
        }

        .i-title em {
          color: #a0722a;
          font-style: italic;
        }

        .i-sub {
          margin-top: 1.5rem;
          color: #6b6050;
          font-size: 0.95rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        /* DIVIDER */
        .i-divider {
          margin: 3rem auto;
          width: 80%;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(160,114,42,0.4), transparent);
        }

        /* HISTORIA */
        .i-section {
          max-width: 900px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .i-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.7rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 1rem;
          display: block;
        }

        .i-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.4rem;
          line-height: 1.8;
          color: #1a1710;
          font-weight: 300;
        }

        /* TIMELINE */
        .i-timeline {
          margin-top: 5rem;
          display: grid;
          gap: 2rem;
        }

        .i-item {
          padding: 2rem;
          border-left: 2px solid rgba(160,114,42,0.4);
          position: relative;
        }

        .i-item::before {
          content: "";
          width: 10px;
          height: 10px;
          background: #a0722a;
          position: absolute;
          left: -6px;
          top: 2rem;
          transform: rotate(45deg);
        }

        .i-year {
          font-size: 0.8rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 0.5rem;
        }

        .i-desc {
          font-size: 0.95rem;
          color: #6b6050;
        }

        /* FOOTER */
        .i-footer {
          margin-top: 5rem;
          padding: 2rem;
          text-align: center;
          border-top: 1px solid rgba(160,114,42,0.2);
          font-size: 0.8rem;
          color: #9a8a75;
        }

      `}</style>

      <main className="i-root">

        {/* HERO */}
        <section className="i-hero">
          <h1 className="i-title">
            Nuestra <em>historia</em>
          </h1>
          <p className="i-sub">
            Cada proyecto tiene un origen. El nuestro nace desde la familia, el esfuerzo y una visión clara.
          </p>
        </section>

        <div className="i-divider" />

        {/* HISTORIA */}
        <section className="i-section">
          <span className="i-label">Origen</span>
          <p className="i-text">
            {historia}
          </p>

          {/* TIMELINE */}
          <div className="i-timeline">

            <div className="i-item">
              <div className="i-year">Inicio</div>
              <div className="i-desc">Raíces en Bolivia, rodeados de naturaleza y recursos.</div>
            </div>

            <div className="i-item">
              <div className="i-year">Expansión</div>
              <div className="i-desc">Llegada a España y aprendizaje en construcción.</div>
            </div>

            <div className="i-item">
              <div className="i-year">Especialización</div>
              <div className="i-desc">Desarrollo profesional en reformas, viviendas e instalaciones.</div>
            </div>

            <div className="i-item">
              <div className="i-year">Hoy</div>
              <div className="i-desc">Construyendo estabilidad y confort en cada hogar.</div>
            </div>

          </div>
        </section>

        <div className="i-footer">
          © Caminos Sobre las Nubes · Construyendo hogares con propósito
        </div>

      </main>
    </>
  );
}