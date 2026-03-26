// src/components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // Instalar: npm install lucide-react

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevenir scroll cuando el menú móvil está abierto
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const menu = [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/services" },
    { name: "Proyectos", href: "/projects" },
    { name: "Contacto", href: "/contact" },
    { name: "Sobre Nosotros", href: "/inspiration" },
  ];

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full z-50 py-4 lg:py-6 transition-all duration-300
          ${
            scrolled
              ? "bg-[#0a0f1c]/95 backdrop-blur-lg shadow-xl"
              : "bg-[#0a0f1c]/80"
          }
        `}
      >
        {/* Línea superior */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>

        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-12">

          {/* LOGO */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[0.2em] sm:tracking-[0.25em] text-yellow-400">
              TEDEX
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-400 tracking-[0.2em] sm:tracking-[0.3em] uppercase">
              Camino sobre las nubes
            </p>
          </div>

          {/* MENÚ DESKTOP */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {menu.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onMouseEnter={() => setHoveredLink(index)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative group"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`
                      relative text-[15px] xl:text-[17px] tracking-[0.1em] xl:tracking-[0.12em] font-medium
                      transition-all duration-300 whitespace-nowrap
                      ${
                        hoveredLink === index
                          ? "text-yellow-400"
                          : "text-gray-300 group-hover:text-yellow-400"
                      }
                    `}
                  >
                    {item.name}
                    {/* Línea inferior animada */}
                    <span
                      className={`
                        absolute left-0 -bottom-1 h-[2px]
                        bg-yellow-400 transition-all duration-300
                        ${hoveredLink === index ? "w-full" : "w-0 group-hover:w-full"}
                      `}
                    />
                  </span>
                  
                  {/* PUNTO AMARILLO - EFECTO HOVER */}
                  <span
                    className={`
                      w-1.5 h-1.5 rounded-full bg-yellow-400
                      transition-all duration-300
                      ${
                        hoveredLink === index 
                          ? "opacity-100 scale-100" 
                          : "opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                      }
                    `}
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* BOTÓN DESKTOP */}
          <Link href="/contact" className="hidden lg:block">
            <button className="
              px-5 xl:px-7 py-2.5 xl:py-3 rounded-lg
              border border-yellow-400/40
              text-brown-400 text-xs xl:text-sm tracking-wider
              hover:bg-yellow-400 hover:text-black
              transition-all duration-300 whitespace-nowrap
              relative overflow-hidden group
            ">
              <span className="relative z-10">PRESUPUESTO</span>
              <span className="absolute inset-0 bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          </Link>

          {/* BOTÓN MENÚ MÓVIL */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-yellow-400 p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 sm:w-7 sm:h-7" />
            ) : (
              <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
            )}
          </button>
        </div>
      </nav>

      {/* MENÚ MÓVIL OVERLAY */}
      <div
        className={`
          fixed inset-0 bg-[#0a0f1c]/98 backdrop-blur-lg z-40
          transition-all duration-500 lg:hidden
          ${mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}
        `}
        style={{ top: '72px' }}
      >
        <div className="flex flex-col items-center justify-start pt-12 sm:pt-16 px-4 h-full">
          {menu.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="group relative w-full"
            >
              <div className="flex items-center justify-center gap-3 py-4 sm:py-5 border-b border-gray-800">
                <span className="
                  text-2xl sm:text-3xl text-gray-300 group-hover:text-yellow-400
                  transition-all duration-300
                ">
                  {item.name}
                </span>
                {/* Punto amarillo para móvil */}
                <span className="
                  w-2 h-2 rounded-full bg-yellow-400
                  opacity-0 group-hover:opacity-100
                  transition-all duration-300
                " />
              </div>
            </Link>
          ))}
          
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="w-full mt-8">
            <button className="
              w-full py-4 rounded-lg
              bg-yellow-400 text-black font-bold text-lg
              hover:bg-yellow-300 transition-all duration-300
              relative overflow-hidden group
            ">
              <span className="relative z-10">SOLICITAR PRESUPUESTO</span>
              <span className="absolute inset-0 bg-yellow-300 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}