// src/components/Navbar.tsx
"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50 py-5 transition-all duration-500
        ${scrolled 
          ? "bg-gradient-to-r from-[#0a0f1c] via-[#1a1f2e] to-[#0a0f1c] backdrop-blur-md shadow-2xl" 
          : "bg-gradient-to-r from-[#0a0f1c]/95 via-[#1a1f2e]/95 to-[#0a0f1c]/95"
        }
      `}
      style={{
        borderBottom: scrolled 
          ? "1px solid rgba(255, 215, 0, 0.3)" 
          : "1px solid rgba(255, 215, 0, 0.1)"
      }}
    >
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-50"></div>
      
      <div className="max-w-9xl mx-auto flex justify-between items-center px-8 lg:px-16">
        
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-yellow-500/20 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          <div className="relative">
            <h1 className="text-2xl font-black bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300 bg-clip-text text-transparent tracking-[0.3em]">
              TEDEX
            </h1>
            <div className="relative">
              <p className="text-[10px] font-light text-gray-400 tracking-[0.4em] uppercase">
                Camino sobre las nubes
              </p>
              <div className="absolute -bottom-1 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {["Inicio", "Servicios", "Proyectos", "Contacto"].map((item, index) => (
            <a
              key={item}
              href="#"
              className={`
                relative px-5 py-2 text-base font-light tracking-wide
                transition-all duration-500 ease-out group
                ${hoveredLink === index 
                  ? "text-yellow-500" 
                  : "text-gray-300 hover:text-yellow-400"
                }
              `}
              onMouseEnter={() => setHoveredLink(index)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/10 to-yellow-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg blur-sm"></span>
              
              <span className={`
                absolute bottom-0 left-1/2 h-[2px] bg-gradient-to-r from-yellow-400 to-yellow-600
                transition-all duration-500 ease-out
                ${hoveredLink === index 
                  ? "w-full left-0" 
                  : "w-0 left-1/2"}
              `}></span>
              
              <span className="relative z-10 flex items-center gap-2">
                {item}
                <span className={`
                  w-1.5 h-1.5 rounded-full bg-yellow-500 
                  transition-all duration-500
                  ${hoveredLink === index ? "opacity-100 scale-100" : "opacity-0 scale-0"}
                `}></span>
              </span>
            </a>
          ))}
        </div>

        <div className="hidden md:block relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>
          
          <button className="
            relative px-8 py-3 
            bg-gradient-to-r from-[#1a1f2e] to-[#0f1422]
            border border-yellow-500/30
            rounded-xl
            text-yellow-500 font-medium tracking-wider
            transition-all duration-500
            overflow-hidden
            group
          ">
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
            
            <span className="absolute inset-0 border border-yellow-500/0 rounded-xl group-hover:border-yellow-500/40 transition-all duration-500"></span>
            
            <span className="relative z-10 flex items-center gap-3">
              <span>PRESUPUESTO</span>
              <svg 
                className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {scrolled && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-px h-20 bg-gradient-to-b from-yellow-500/0 via-yellow-500/50 to-yellow-500/0 animate-pulse"></div>
          <div className="absolute top-0 right-1/3 w-px h-16 bg-gradient-to-b from-yellow-500/0 via-yellow-500/30 to-yellow-500/0 animate-pulse delay-300"></div>
        </div>
      )}
    </nav>
  );
}