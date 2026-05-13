'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  History, 
  Target, 
  Users, 
  Award, 
  Code, 
  Server, 
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { useTheme } from '@/context/ThemeContext';

const AboutPage = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  return (
    <div className={`min-h-screen pt-32 pb-20 transition-colors duration-700 ${isUltraDark ? 'bg-black text-white selection:bg-cyan-400 selection:text-black' : 'bg-white text-slate-900 selection:bg-black selection:text-white'}`}>
      {/* Intro */}
      <section className="px-6 max-w-7xl mx-auto mb-40 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className={`text-7xl md:text-9xl font-display font-bold tracking-tighter mb-12 transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>
            SOMOS <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-200'}>BWP.</span>
          </h1>
          <p className={`text-2xl font-light leading-relaxed italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            Nacidos de la necesidad de elevar la ingeniería de software a un nivel artístico y matemático. 10 años de experiencia, dos mentes, infinitas soluciones.
          </p>
        </motion.div>
      </section>

      {/* Founders Deep Dive */}
      <section className="px-6 max-w-7xl mx-auto space-y-40">
        {/* Bryan */}
        <div className="flex flex-col md:flex-row gap-20 items-center">
          <div className="flex-1 relative group">
            <div className={`aspect-[3/4] rounded-[60px] overflow-hidden shadow-2xl transition-colors ${isUltraDark ? 'border border-white/10' : ''}`}>
              <Image 
                src="https://picsum.photos/seed/bryan_senior/800/1000"
                alt="Bryan Cárcamo"
                fill
                className={`object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ${isUltraDark ? 'opacity-80 group-hover:opacity-100' : ''}`}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className={`absolute -bottom-10 -right-10 w-48 h-48 rounded-full flex items-center justify-center border-8 shadow-2xl z-20 transition-all ${
              isUltraDark ? 'bg-cyan-500 text-black border-black shadow-[0_0_30px_rgba(6,182,212,0.4)]' : 'bg-black text-white border-white'
            }`}>
              <div className="text-center">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-[8px] font-black uppercase tracking-widest">Años de Experticia</div>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <h2 className={`text-sm font-black uppercase tracking-[0.5em] mb-6 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-300'}`}>Software Architect</h2>
            <h3 className={`text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8 leading-[0.9] transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>ING. BRYAN CÁRCAMO</h3>
            <div className={`space-y-6 text-xl font-light leading-relaxed mb-10 italic transition-colors ${isUltraDark ? 'text-white/70' : 'text-slate-500'}`}>
              <p>&quot;En el código no hay gris; o es perfecto o es deuda técnica.&quot;</p>
              <p>Senior Software Architect especializado en entornos cloud masivos y ciberseguridad avanzada. Bryan ha liderado implementaciones de Zero Trust para corporaciones multinacionales, asegurando billones de transacciones digitales.</p>
              <p>Su visión se centra en la resiliencia y el escalamiento horizontal infinito, dominando entornos como AWS, Azure y Google Cloud con precisión quirúrgica.</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className={`font-bold text-xs uppercase tracking-widest mb-4 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`}>Cloud Mastery</h4>
                <ul className={`text-sm space-y-2 transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-400'}`}>
                  <li>• Serverless Architect</li>
                  <li>• DevSecOps Advanced</li>
                  <li>• Multi-Region Resilience</li>
                </ul>
              </div>
              <div>
                <h4 className={`font-bold text-xs uppercase tracking-widest mb-4 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`}>Security</h4>
                <ul className={`text-sm space-y-2 transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-400'}`}>
                  <li>• Zero Trust Implementation</li>
                  <li>• Cryptography Ops</li>
                  <li>• Compliance Expert</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Carlos */}
        <div className="flex flex-col md:flex-row-reverse gap-20 items-center">
          <div className="flex-1 relative group">
            <div className={`aspect-[3/4] rounded-[60px] overflow-hidden shadow-2xl transition-colors ${isUltraDark ? 'border border-white/10' : ''}`}>
              <Image 
                src="https://picsum.photos/seed/carlos_senior/800/1000"
                alt="Carlos Alvarez"
                fill
                className={`object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ${isUltraDark ? 'opacity-80 group-hover:opacity-100' : ''}`}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="flex-1">
            <h2 className={`text-sm font-black uppercase tracking-[0.5em] mb-6 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-300'}`}>Tech Director</h2>
            <h3 className={`text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8 leading-[0.9] transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>ING. CARLOS ALVAREZ</h3>
            <div className={`space-y-6 text-xl font-light leading-relaxed mb-10 italic transition-colors ${isUltraDark ? 'text-white/70' : 'text-slate-500'}`}>
              <p>&quot;La complejidad técnica se resuelve con simplicidad arquitectónica.&quot;</p>
              <p>Senior Software Engineer encargado de la dirección técnica y la optimización de procesos. Carlos es un visionario en la integración de sistemas legacy con arquitecturas de microservicios modernas.</p>
              <p>Con más de una década en las trincheras del código, su habilidad para encontrar soluciones lógicas a problemas imposibles lo ha convertido en un referente de la ingeniería de software a medida.</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className={`font-bold text-xs uppercase tracking-widest mb-4 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`}>Engineering</h4>
                <ul className={`text-sm space-y-2 transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-400'}`}>
                  <li>• System Orchestration</li>
                  <li>• High-Scale Databases</li>
                  <li>• Custom Engine Design</li>
                </ul>
              </div>
              <div>
                <h4 className={`font-bold text-xs uppercase tracking-widest mb-4 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`}>Leadership</h4>
                <ul className={`text-sm space-y-2 transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-400'}`}>
                  <li>• Technical Strategy</li>
                  <li>• Process Optimization</li>
                  <li>• Rapid Prototyping</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`mt-40 py-40 transition-colors duration-700 ${isUltraDark ? 'bg-white/5 border-y border-white/5' : 'bg-slate-50'}`}>
        <div className="px-6 max-w-7xl mx-auto">
          <h2 className={`text-center text-sm font-black uppercase tracking-[0.5em] mb-20 transition-colors ${isUltraDark ? 'text-cyan-400/30' : 'text-slate-300'}`}>NUESTRA FILOSOFÍA</h2>
          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl transition-all ${
                isUltraDark ? 'bg-cyan-500 text-black group-hover:bg-white' : 'bg-white text-black'
              }`}>
                <Target />
              </div>
              <h4 className={`text-2xl font-display font-bold mb-4 tracking-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>Precisión</h4>
              <p className={`font-light transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-500'}`}>Cada línea de código tiene un propósito. No hay espacio para lo superfluo.</p>
            </div>
            <div className="text-center group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl transition-all ${
                isUltraDark ? 'bg-cyan-500 text-black group-hover:bg-white' : 'bg-white text-black'
              }`}>
                <Zap />
              </div>
              <h4 className={`text-2xl font-display font-bold mb-4 tracking-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>Velocidad</h4>
              <p className={`font-light transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-500'}`}>Optimización extrema. Software que responde antes de que el usuario lo piense.</p>
            </div>
            <div className="text-center group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl transition-all ${
                isUltraDark ? 'bg-cyan-500 text-black group-hover:bg-white' : 'bg-white text-black'
              }`}>
                <ShieldCheck />
              </div>
              <h4 className={`text-2xl font-display font-bold mb-4 tracking-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>Resiliencia</h4>
              <p className={`font-light transition-colors ${isUltraDark ? 'text-slate-400' : 'text-slate-500'}`}>Entornos inexpugnables. La seguridad no es una opción, es nuestra base.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
