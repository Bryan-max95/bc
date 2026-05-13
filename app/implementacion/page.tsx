'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Settings, 
  Search, 
  Rocket, 
  ShieldCheck, 
  Activity, 
  ChevronRight,
  ClipboardCheck,
  Zap
} from 'lucide-react';
import Link from 'next/link';

// Reuse common components or define a shared layout later
// For now, I'll define a simpler version of the shared structure

import { useTheme } from '@/context/ThemeContext';

const ImplementationPage = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const steps = [
    {
      title: '01. Descubrimiento & Auditoría',
      desc: 'No empezamos a programar sin entender. Evaluamos tus sistemas actuales, deudas técnicas y cuellos de botella operativos mediante una auditoría profunda liderada por nuestros arquitectos senior.',
      icon: <Search className="w-8 h-8" />,
      tag: 'Estrategia'
    },
    {
      title: '02. Blueprint de Arquitectura',
      desc: 'Diseñamos la estructura de la solución. Cloud nativo, resiliencia multi-regional y seguridad desde la base (Security by Design). Definimos el stack tecnológico óptimo para tu caso de uso específico.',
      icon: <Settings className="w-8 h-8" />,
      tag: 'Diseño Técnico'
    },
    {
      title: '03. Ingeniería de Alto Rendimiento',
      desc: 'Implementamos código robusto con paradigmas modernos. Orquestación de microservicios, bases de datos optimizadas y CI/CD automatizado para despliegues seguros y fluidos.',
      icon: <Activity className="w-8 h-8" />,
      tag: 'Desarrollo'
    },
    {
      title: '04. Hardening & QA',
      desc: 'Pruebas de estrés, auditorías de seguridad y optimización de latencia. Nos aseguramos de que el software no solo funcione, sino que sea inexpugnable y extremadamente rápido.',
      icon: <ShieldCheck className="w-8 h-8" />,
      tag: 'Seguridad'
    },
    {
      title: '05. Despliegue & Escalado',
      desc: 'Llevamos la solución a entornos de producción en la nube (AWS/Azure/GCP). Monitoreo 24/7 y planes de autorecuperación para garantizar la continuidad del negocio.',
      icon: <Rocket className="w-8 h-8" />,
      tag: 'Lanzamiento'
    }
  ];

  return (
    <div className={`min-h-screen pt-32 pb-20 transition-colors duration-700 ${isUltraDark ? 'bg-black text-white selection:bg-cyan-400 selection:text-black' : 'bg-white text-slate-900 selection:bg-black selection:text-white'}`}>
      {/* Header */}
      <section className="px-6 max-w-7xl mx-auto mb-32 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className={`inline-flex items-center space-x-2 border px-4 py-1.5 rounded-full mb-8 transition-colors ${
            isUltraDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'
          }`}>
            <span className={`text-[10px] font-black tracking-[0.3em] uppercase transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Engineering Methodology</span>
          </div>
          <h1 className={`text-6xl md:text-8xl font-display font-bold tracking-tighter leading-tight mb-8 transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>
            NUESTRO PROCESO DE <span className={`${isUltraDark ? 'text-cyan-400 shadow-sm' : 'text-slate-300'} italic`}>ALTA GAMA.</span>
          </h1>
          <p className={`text-2xl font-light max-w-2xl leading-relaxed italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            &quot;Evaluamos para innovar.&quot; La implementación en BWP Software es una ciencia exacta donde la precisión arquitectónica se encuentra con la ejecución impecable.
          </p>
        </motion.div>
      </section>

      {/* Process Steps */}
      <section className="px-6 max-w-7xl mx-auto space-y-32">
        {steps.map((step, i) => (
          <motion.div 
            key={step.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col md:flex-row gap-16 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="flex-1">
              <div className={`text-sm font-bold uppercase tracking-[0.3em] mb-6 transition-colors ${isUltraDark ? 'text-cyan-400/40' : 'text-slate-300'}`}>{step.tag}</div>
              <h2 className={`text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8 leading-[0.9] transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>{step.title}</h2>
              <p className={`text-xl leading-relaxed font-light mb-10 transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
                {step.desc}
              </p>
              <div className="flex items-center space-x-4 text-white">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                  isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-black text-white'
                }`}>
                  <ChevronRight size={24} />
                </div>
                <span className={`font-bold text-sm tracking-widest uppercase transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>Expertise Senior Aplicado</span>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className={`aspect-square rounded-[60px] flex items-center justify-center relative overflow-hidden group transition-colors ${
                isUltraDark ? 'bg-white/5 border border-white/10' : 'bg-slate-50'
              }`}>
                <div className={`transform scale-[3] group-hover:scale-[3.5] group-hover:rotate-6 transition-all duration-700 opacity-20 ${
                  isUltraDark ? 'text-cyan-400' : 'text-black'
                }`}>
                  {step.icon}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-32 h-32 rounded-3xl shadow-2xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 ${
                    isUltraDark ? 'bg-black border border-white/10 text-cyan-400' : 'bg-white text-black'
                  }`}>
                    <div>
                      {step.icon}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Call to Action */}
      <section className="px-6 max-w-7xl mx-auto py-40">
        <div className={`rounded-[80px] p-12 md:p-32 text-center relative overflow-hidden transition-all duration-700 ${
          isUltraDark ? 'bg-[#0a0a0a] border border-white/5 shadow-[0_0_80px_rgba(0,0,0,1)]' : 'bg-black'
        }`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className={`text-5xl md:text-8xl font-display font-bold tracking-tighter mb-12 transition-colors ${isUltraDark ? 'text-white' : 'text-white'}`}>
              LISTO PARA <br /> LA <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-500'}>TRANSFORMACIÓN?</span>
            </h2>
            <Link 
              href="/"
              className={`inline-block px-12 py-6 rounded-full text-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl ${
                isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_30px_rgba(6,182,212,0.3)]' : 'bg-white text-black'
              }`}
            >
              Iniciar Nueva Auditoría
            </Link>
          </motion.div>
          {/* Decorative blur */}
          <div className={`absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[100px] transition-colors duration-1000 ${
            isUltraDark ? 'bg-cyan-500/10' : 'bg-white/10'
          }`}></div>
        </div>
      </section>
    </div>
  );
};

export default ImplementationPage;
