"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

// Lista de códigos de país (ampliable)
const countryCodes = [
  { code: "+49", country: "Alemania" },
  { code: "+213", country: "Argelia" },
  { code: "+54", country: "Argentina" },
  { code: "+61", country: "Australia" },
  { code: "+880", country: "Bangladesh" },
  { code: "+32", country: "Bélgica" },
  { code: "+591", country: "Bolivia" },
  { code: "+387", country: "Bosnia y Herzegovina" },
  { code: "+55", country: "Brasil" },
  { code: "+359", country: "Bulgaria" },
  { code: "+376", country: "Andorra" },
  { code: "+56", country: "Chile" },
  { code: "+86", country: "China" },
  { code: "+57", country: "Colombia" },
  { code: "+82", country: "Corea del Sur" },
  { code: "+385", country: "Croacia" },
  { code: "+53", country: "Cuba" },
  { code: "+45", country: "Dinamarca" },
  { code: "+593", country: "Ecuador" },
  { code: "+20", country: "Egipto" },
  { code: "+503", country: "El Salvador" },
  { code: "+971", country: "Emiratos Árabes Unidos" },
  { code: "+421", country: "Eslovaquia" },
  { code: "+386", country: "Eslovenia" },
  { code: "+34", country: "España" },
  { code: "+372", country: "Estonia" },
  { code: "+1", country: "Estados Unidos/Canadá" },
  { code: "+358", country: "Finlandia" },
  { code: "+33", country: "Francia" },
  { code: "+30", country: "Grecia" },
  { code: "+502", country: "Guatemala" },
  { code: "+509", country: "Haití" },
  { code: "+504", country: "Honduras" },
  { code: "+36", country: "Hungría" },
  { code: "+91", country: "India" },
  { code: "+62", country: "Indonesia" },
  { code: "+353", country: "Irlanda" },
  { code: "+98", country: "Irán" },
  { code: "+972", country: "Israel" },
  { code: "+39", country: "Italia" },
  { code: "+81", country: "Japón" },
  { code: "+383", country: "Kosovo" },
  { code: "+371", country: "Letonia" },
  { code: "+218", country: "Libia" },
  { code: "+370", country: "Lituania" },
  { code: "+352", country: "Luxemburgo" },
  { code: "+389", country: "Macedonia" },
  { code: "+60", country: "Malasia" },
  { code: "+356", country: "Malta" },
  { code: "+212", country: "Marruecos" },
  { code: "+52", country: "México" },
  { code: "+373", country: "Moldavia" },
  { code: "+377", country: "Mónaco" },
  { code: "+505", country: "Nicaragua" },
  { code: "+64", country: "Nueva Zelanda" },
  { code: "+47", country: "Noruega" },
  { code: "+92", country: "Pakistán" },
  { code: "+507", country: "Panamá" },
  { code: "+595", country: "Paraguay" },
  { code: "+31", country: "Países Bajos" },
  { code: "+51", country: "Perú" },
  { code: "+63", country: "Filipinas" },
  { code: "+48", country: "Polonia" },
  { code: "+351", country: "Portugal" },
  { code: "+44", country: "Reino Unido" },
  { code: "+809", country: "República Dominicana" },
  { code: "+420", country: "República Checa" },
  { code: "+7", country: "Rusia" },
  { code: "+378", country: "San Marino" },
  { code: "+966", country: "Arabia Saudita" },
  { code: "+381", country: "Serbia" },
  { code: "+65", country: "Singapur" },
  { code: "+94", country: "Sri Lanka" },
  { code: "+27", country: "Sudáfrica" },
  { code: "+249", country: "Sudán" },
  { code: "+46", country: "Suecia" },
  { code: "+41", country: "Suiza" },
  { code: "+66", country: "Tailandia" },
  { code: "+216", country: "Túnez" },
  { code: "+90", country: "Turquía" },
  { code: "+380", country: "Ucrania" },
  { code: "+598", country: "Uruguay" },
  { code: "+379", country: "Ciudad del Vaticano" },
  { code: "+58", country: "Venezuela" },
  { code: "+84", country: "Vietnam" },
  { code: "+354", country: "Islandia" },
  { code: "+350", country: "Gibraltar" },
];

const contactInfo = {
  direccion: "Av. Canserra 105, bj-3, 08906 Hospitalet – Barcelona",
  email: "example@gmail.com",
};

const contactos = [
  {
    nombre: "Alex Tedy Lozada Coca",
    rol: "Contacto principal",
    telefono: "+34 663 76 78 38",
    foto: "https://imgs.search.brave.com/p-pucoLVGI8sJNa6gW9TjyS4bWI7wloZpebPcAdRmI4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvbWF0/Y2hpbmctYW5pbWUt/cHJvZmlsZS1waWN0/dXJlcy0xMDg4LXgt/MTA4OC13MnhvN2V5/eXZtd2lkdTR4Lmpw/Zw",
  },
  {
    nombre: "Nerio Tedy Lozada Vásquez",
    rol: "Contacto secundario",
    telefono: "+34 631 44 23 25",
    foto: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCode: "+34",
    phoneNumber: "",
    message: "",
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phoneCode: "+34",
      phoneNumber: "",
      message: "",
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Barlow:wght@300;400;500;600&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap');

        /* ── ROOT ── */
        .contact-root {
          font-family: 'Barlow', sans-serif;
          background-color: #ffffff;
          min-height: 100vh;
          overflow-x: hidden;
        }

        /* ── HERO ── */
        .contact-hero {
          position: relative;
          padding: 10rem 0 5rem;
          overflow: hidden;
          background-color: #ffffff;
        }

        .c-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(180,140,80,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(180,140,80,0.1) 1px, transparent 1px);
          background-size: 80px 80px;
        }

        .c-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, #ffffff 100%);
        }

        .c-hero-inner {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2.5rem;
        }

        .c-label {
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

        .c-label::before {
          content: '';
          display: block;
          width: 2rem;
          height: 1px;
          background: #a0722a;
        }

        .c-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 300;
          color: #1a1710;
          line-height: 1.05;
          margin: 0 0 1.2rem;
        }

        .c-hero-title em {
          font-style: italic;
          color: #a0722a;
        }

        .c-hero-sub {
          color: #6b6050;
          font-size: 0.95rem;
          font-weight: 300;
          line-height: 1.8;
          max-width: 48ch;
        }

        .c-divider {
          max-width: 1200px;
          margin: 3.5rem auto 0;
          padding: 0 2.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .c-divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(160,114,42,0.3), transparent);
        }

        .c-divider-diamond {
          width: 6px; height: 6px;
          background: #a0722a;
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        /* ── MANIFESTO STRIP ── */
        .c-strip {
          border-top: 1px solid rgba(160,114,42,0.2);
          border-bottom: 1px solid rgba(160,114,42,0.2);
          padding: 1.6rem 0;
          overflow: hidden;
          white-space: nowrap;
          background: rgba(160,114,42,0.04);
        }

        .c-strip-inner {
          display: inline-flex;
          gap: 4rem;
          animation: cmarquee 24s linear infinite;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #b89a6a;
        }

        .c-strip-inner span { color: #a0722a; }

        @keyframes cmarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* ── SECTION WRAPPER ── */
        .c-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 6rem 2.5rem;
        }

        .c-eyebrow {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .c-eyebrow-line { width: 3rem; height: 1px; background: #a0722a; }

        .c-eyebrow-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #a0722a;
        }

        .c-section-heading {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 300;
          color: #1a1710;
          margin: 0 0 3.5rem;
          line-height: 1.1;
        }

        /* ── SHARED CARD BASE ── */
        .c-card {
          background: #fafaf8;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease, box-shadow 0.4s ease;
        }

        .c-card:hover {
          background: #fff8ee;
          box-shadow: inset 0 0 0 1px rgba(160,114,42,0.25);
        }

        .c-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s ease;
        }

        .c-card:hover::before { transform: scaleX(1); }

        /* ── CONTACT PERSONS GRID ── */
        .c-persons-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5px;
          background: rgba(160,114,42,0.15);
          border: 1px solid rgba(160,114,42,0.15);
          margin-bottom: 1.5px;
        }

        .c-person-card {
          padding: 2.8rem;
          display: flex;
          gap: 1.8rem;
          align-items: flex-start;
        }

        /* Foto / placeholder */
        .c-person-photo {
          width: 88px;
          height: 88px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(160,114,42,0.3);
          flex-shrink: 0;
          background: #f0e8d8;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: border-color 0.3s ease;
        }

        .c-card:hover .c-person-photo {
          border-color: #a0722a;
        }

        .c-photo-placeholder {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2rem;
          font-weight: 300;
          color: #a0722a;
          user-select: none;
        }

        .c-person-info { flex: 1; }

        .c-person-rol {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 0.4rem;
          display: block;
        }

        .c-person-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.4rem;
          font-weight: 400;
          color: #1a1710;
          margin: 0 0 0.9rem;
          line-height: 1.2;
        }

        .c-person-phone {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.88rem;
          font-weight: 400;
          color: #6b6050;
          margin-bottom: 0.5rem;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .c-person-phone:hover { color: #a0722a; }

        .c-person-email {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.83rem;
          font-weight: 300;
          color: #9a8a75;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .c-person-email:hover { color: #a0722a; }

        .c-icon {
          width: 14px; height: 14px;
          color: #a0722a;
          flex-shrink: 0;
        }

        /* ── INFO + FORM ROW ── */
        .c-bottom-row {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 1.5px;
          background: rgba(160,114,42,0.15);
          border: 1px solid rgba(160,114,42,0.15);
          border-top: none;
        }

        /* Info column */
        .c-info-col {
          display: flex;
          flex-direction: column;
          gap: 1.5px;
          background: rgba(160,114,42,0.15);
        }

        .c-info-block {
          padding: 2.2rem 2.5rem;
          flex: 1;
        }

        .c-info-block-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 1.2rem;
          display: block;
        }

        .c-info-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 0.9rem;
          font-size: 0.85rem;
          color: #6b6050;
          font-weight: 300;
          line-height: 1.6;
        }

        .c-info-row:last-child { margin-bottom: 0; }

        .c-schedule-item {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .c-schedule-main {
          font-size: 0.85rem;
          color: #1a1710;
          font-weight: 400;
        }

        .c-schedule-sub {
          font-size: 0.75rem;
          color: #9a8a75;
          font-weight: 300;
        }

        /* Map placeholder */
        .c-map-block {
          background: #f5f0e8 !important;
          padding: 0 !important;
          min-height: 160px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 0.5rem;
        }

        .c-map-block:hover { background: #ede5d5 !important; }

        .c-map-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #b89a6a;
        }

        .c-map-addr {
          font-size: 0.78rem;
          color: #9a8a75;
          font-weight: 300;
          text-align: center;
          padding: 0 1.5rem;
          line-height: 1.5;
        }

        /* Form column */
        .c-form-col {
          padding: 3rem;
          background: #fafaf8;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .c-form-col::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(to right, #a0722a, transparent);
        }

        .c-form-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.7rem;
          font-weight: 300;
          color: #1a1710;
          margin: 0 0 0.5rem;
          line-height: 1.2;
        }

        .c-form-sub {
          font-size: 0.8rem;
          color: #9a8a75;
          font-weight: 300;
          margin-bottom: 2rem;
        }

        .c-field {
          margin-bottom: 1.2rem;
        }

        .c-field label {
          display: block;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #a0722a;
          margin-bottom: 0.5rem;
        }

        .c-input, .c-textarea {
          width: 100%;
          padding: 0.85rem 1rem;
          background: #ffffff;
          border: 1px solid rgba(160,114,42,0.2);
          border-radius: 0;
          font-family: 'Barlow', sans-serif;
          font-size: 0.88rem;
          font-weight: 300;
          color: #1a1710;
          outline: none;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          box-sizing: border-box;
          resize: none;
        }

        .c-input::placeholder, .c-textarea::placeholder {
          color: #c5b89a;
        }

        .c-input:focus, .c-textarea:focus {
          border-color: #a0722a;
          box-shadow: 0 0 0 3px rgba(160,114,42,0.08);
        }

        .c-submit {
          width: 100%;
          padding: 1rem 2rem;
          background: transparent;
          border: 1px solid rgba(160,114,42,0.6);
          color: #a0722a;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease;
          margin-top: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
        }

        .c-submit::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #a0722a;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s ease;
        }

        .c-submit:hover { color: #ffffff; }
        .c-submit:hover::before { transform: scaleX(1); }

        .c-submit span { position: relative; }

        /* Success toast */
        .c-toast {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: #1a1710;
          color: #f0ead8;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          padding: 1rem 1.8rem;
          border-left: 3px solid #a0722a;
          z-index: 999;
          animation: toastIn 0.4s ease;
        }

        @keyframes toastIn {
          from { opacity: 0; transform: translateY(1rem); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── FOOTER ── */
        .c-footer {
          border-top: 1px solid rgba(160,114,42,0.15);
          padding: 2rem 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .c-footer-copy {
          font-size: 0.75rem;
          color: #9a8a75;
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        .c-footer-diamond {
          width: 5px; height: 5px;
          background: rgba(160,114,42,0.4);
          transform: rotate(45deg);
          flex-shrink: 0;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .c-persons-grid { grid-template-columns: 1fr; }
          .c-bottom-row { grid-template-columns: 1fr; }
          .c-info-col { gap: 1.5px; }
          .c-footer { flex-direction: column; text-align: center; }
        }

        @media (max-width: 600px) {
          .c-person-card { flex-direction: column; align-items: center; text-align: center; }
          .c-person-phone, .c-person-email { justify-content: center; }
        }
      `}</style>

       <main className="contact-root">
        {/* ── HERO ── */}
        <section className="contact-hero">
          <div className="c-grid-bg" />
          <div className="c-vignette" />
          <div className="c-hero-inner">
            <div className="c-label">Ponerse en contacto</div>
            <h1 className="c-hero-title">
              Hablemos de tu<br />
              <em>próximo proyecto</em>
            </h1>
            <p className="c-hero-sub">
              Estamos listos para transformar tus espacios. Contáctanos por teléfono,
              correo electrónico o visítanos en nuestra oficina en Barcelona.
            </p>
          </div>
          <div className="c-divider">
            <div className="c-divider-line" />
            <div className="c-divider-diamond" />
            <div className="c-divider-line" />
          </div>
        </section>

        {/* ── STRIP ── */}
        <div className="c-strip">
          <div className="c-strip-inner">
            {[...Array(2)].map((_, i) => (
              <span
                key={i}
                style={{ display: "inline-flex", gap: "4rem", alignItems: "center" }}
              >
                Llámanos
                <span>◆</span>
                Escríbenos
                <span>◆</span>
                Visítanos en Barcelona
                <span>◆</span>
                Atención personalizada
                <span>◆</span>
                Presupuesto sin compromiso
                <span>◆</span>
                Respuesta en 24 horas
                <span>◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <section className="c-section">
          <div className="c-eyebrow">
            <div className="c-eyebrow-line" />
            <span className="c-eyebrow-text">Nuestro equipo</span>
          </div>
          <h2 className="c-section-heading">
            Dos personas,<br />un mismo compromiso
          </h2>

          <div className="c-persons-grid">
            {contactos.map((c, i) => (
              <div key={i} className="c-card c-person-card">
                <div className="c-person-photo">
                  {c.foto ? (
                    <img
                      src={c.foto}
                      alt={c.nombre}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <span className="c-photo-placeholder">{c.nombre.charAt(0)}</span>
                  )}
                </div>
                <div className="c-person-info">
                  <span className="c-person-rol">{c.rol}</span>
                  <h3 className="c-person-name">{c.nombre}</h3>
                  <a href={`tel:${c.telefono.replace(/\s/g, "")}`} className="c-person-phone">
                    <Phone className="c-icon" />
                    {c.telefono}
                  </a>
                  <a href={`mailto:${contactInfo.email}`} className="c-person-email">
                    <Mail className="c-icon" />
                    {contactInfo.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="c-bottom-row">
            <div className="c-info-col">
              <div className="c-card c-info-block">
                <span className="c-info-block-title">Horario de atención</span>
                <div className="c-info-row">
                  <Clock className="c-icon" style={{ marginTop: "2px" }} />
                  <div className="c-schedule-item">
                    <span className="c-schedule-main">Lun – Vie: 8:00 am – 5:00 pm</span>
                    <span className="c-schedule-sub">Atención presencial en oficina</span>
                  </div>
                </div>
                <div className="c-info-row">
                  <Mail className="c-icon" style={{ marginTop: "2px" }} />
                  <div className="c-schedule-item">
                    <span className="c-schedule-main">Correo electrónico: 24 horas</span>
                    <span className="c-schedule-sub">Respuesta en menos de un día hábil</span>
                  </div>
                </div>
              </div>

              <div className="c-card c-info-block">
                <span className="c-info-block-title">Ubicación</span>
                <div className="c-info-row">
                  <MapPin className="c-icon" style={{ marginTop: "2px" }} />
                  <span>{contactInfo.direccion}</span>
                </div>
              </div>

              <div className="c-card c-map-block" style={{ flex: 1 }}>
                <MapPin style={{ width: "28px", height: "28px", color: "#a0722a" }} />
                <span className="c-map-text">Hospitalet – Barcelona</span>
                <span className="c-map-addr">{contactInfo.direccion}</span>
              </div>
            </div>

            {/* Formulario con campos profesionales */}
            <div className="c-form-col">
              <h3 className="c-form-title">
                Envíanos<br />un mensaje
              </h3>
              <p className="c-form-sub">
                Cuéntanos tu proyecto. Te respondemos a la brevedad.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="c-field">
                  <label>Nombre/s</label>
                  <input
                    className="c-input"
                    type="text"
                    name="firstName"
                    placeholder="Tu nombre"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="c-field">
                  <label>Apellido/s</label>
                  <input
                    className="c-input"
                    type="text"
                    name="lastName"
                    placeholder="Tus apellidos"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="c-field">
                  <label>Correo electrónico</label>
                  <input
                    className="c-input"
                    type="email"
                    name="email"
                    placeholder="tu@correo.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="c-field">
                  <label>Número de celular</label>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <select
                      className="c-input"
                      name="phoneCode"
                      value={form.phoneCode}
                      onChange={handleChange}
                      style={{ width: "auto", minWidth: "100px" }}
                      required
                    >
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} ({c.country})
                        </option>
                      ))}
                    </select>
                    <input
                      className="c-input"
                      type="tel"
                      name="phoneNumber"
                      placeholder="Número de teléfono"
                      value={form.phoneNumber}
                      onChange={handleChange}
                      required
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                <div className="c-field">
                  <label>Mensaje</label>
                  <textarea
                    className="c-textarea"
                    name="message"
                    placeholder="¿En qué proyecto estás pensando?"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    required
                  />
                </div>

                <button type="submit" className="c-submit">
                  <span>Enviar mensaje</span>
                  <span>→</span>
                </button>
              </form>
            </div>
          </div>
        </section>

        <div className="c-footer">
          <span className="c-footer-copy">
            © 2024 TEDEX Construcciones · Todos los derechos reservados
          </span>
          <div className="c-footer-diamond" />
          <span className="c-footer-copy">Hospitalet – Barcelona, España</span>
        </div>

        {enviado && (
          <div className="c-toast">
            ✓ &nbsp; Mensaje enviado — te contactaremos pronto
          </div>
        )}
      </main>
    </>
  );
}