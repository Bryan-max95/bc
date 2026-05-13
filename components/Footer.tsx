'use client';

import * as React from 'react';
import Link from 'next/link';

import { useContact } from '@/context/ContactContext';

import { useTheme } from '@/context/ThemeContext';

const Footer = () => {
  const { openContactModal } = useContact();
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  return (
    <footer className={`transition-all duration-700 py-24 ${isUltraDark ? 'bg-black border-t border-white/5 selection:bg-cyan-400 selection:text-black' : 'bg-white border-t border-slate-100 selection:bg-black selection:text-white'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className={`flex items-center space-x-2 mb-8 transition-colors ${isUltraDark ? 'text-white' : 'text-black'}`}>
              <div className={`w-8 h-8 ${isUltraDark ? 'bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-black'} rounded flex items-center justify-center transition-all`}>
                <span className={`${isUltraDark ? 'text-black' : 'text-white'} font-bold text-sm`}>B</span>
              </div>
              <span className="font-display font-bold text-lg tracking-tight">BWP SOFTWARE</span>
            </div>
            <p className={`max-w-sm mb-8 leading-relaxed font-light italic transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Ingeniería de software de alta gama para empresas que no se conforman con lo ordinario. Especialistas en soluciones complejas, entornos cloud multiregionales y seguridad de grado militar.
            </p>
            <button 
              onClick={openContactModal}
              className={`px-6 py-3 border rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                isUltraDark 
                  ? 'bg-white/5 border-white/10 text-white hover:bg-cyan-500 hover:text-black hover:border-cyan-500' 
                  : 'bg-slate-50 hover:bg-black hover:text-white border-slate-100'
              }`}
            >
              Agendar Auditoría
            </button>
          </div>
          
          <div>
            <h4 className={`font-bold mb-6 uppercase text-xs tracking-[0.3em] transition-colors ${isUltraDark ? 'text-cyan-400/50' : 'text-slate-400'}`}>Navegación</h4>
            <ul className={`space-y-4 text-xs font-bold uppercase tracking-widest transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-500'}`}>
              <li><Link href="/" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Inicio</Link></li>
              <li><Link href="/servicios" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Servicios</Link></li>
              <li><Link href="/soluciones" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Soluciones</Link></li>
              <li><Link href="/implementacion" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Proceso</Link></li>
              <li><Link href="/proyectos" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Proyectos</Link></li>
              <li><Link href="/nosotros" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Nosotros</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className={`font-bold mb-6 uppercase text-xs tracking-[0.3em] transition-colors ${isUltraDark ? 'text-cyan-400/50' : 'text-slate-400'}`}>Contacto Directo</h4>
            <ul className={`space-y-4 text-sm font-light leading-relaxed transition-colors ${isUltraDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <li className="flex flex-col">
                <span className={`font-bold uppercase text-[10px] tracking-widest mb-1 transition-colors ${isUltraDark ? 'text-cyan-400/30' : 'text-slate-400'}`}>Ing. Bryan Cárcamo</span>
                <span className="font-medium">+504 9999-9999</span>
              </li>
              <li className="flex flex-col">
                <span className={`font-bold uppercase text-[10px] tracking-widest mb-1 transition-colors ${isUltraDark ? 'text-cyan-400/30' : 'text-slate-400'}`}>Ing. Carlos Alvarez</span>
                <span className="font-medium">+504 8888-8888</span>
              </li>
              <li className="flex flex-col pt-2">
                <span className={`font-bold uppercase text-[10px] tracking-widest mb-1 transition-colors ${isUltraDark ? 'text-cyan-400/30' : 'text-slate-400'}`}>Email</span>
                <span className="font-medium">contact@bwpsoftware.io</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className={`flex flex-col md:flex-row justify-between items-center pt-12 border-t text-[10px] font-black uppercase tracking-[0.5em] gap-4 transition-colors ${
          isUltraDark ? 'border-white/5 text-slate-500' : 'border-slate-50 text-slate-400'
        }`}>
          <div>© 2026 BWP SOFTWARE. TODOS LOS DERECHOS RESERVADOS.</div>
          <div className="flex space-x-8">
            <Link href="#" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Privacidad</Link>
            <Link href="#" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Términos</Link>
            <Link href="#" className={`transition-colors ${isUltraDark ? 'hover:text-cyan-400' : 'hover:text-black'}`}>Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
