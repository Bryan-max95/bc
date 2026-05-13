'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  Network, 
  Users2, 
  Workflow, 
  ShieldCheck, 
  Globe, 
  Zap, 
  MessageSquare, 
  CheckCircle2,
  ArrowRight,
  Handshake,
  Cpu,
  Layers,
  Database,
  Cloud
} from 'lucide-react';
import Link from 'next/link';

import { useContact } from '@/context/ContactContext';

import { useTheme } from '@/context/ThemeContext';

const SolucionesPage = () => {
  const { openContactModal } = useContact();
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  return (
    <div className={`min-h-screen pt-32 pb-20 transition-colors duration-700 ${isUltraDark ? 'bg-black text-white selection:bg-cyan-400 selection:text-black' : 'bg-white text-slate-900 selection:bg-black selection:text-white'}`}>
      {/* Hero Section */}
      <section className="px-6 max-w-7xl mx-auto mb-32 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <div className={`inline-flex items-center space-x-2 border px-4 py-1.5 rounded-full mb-8 transition-colors ${
            isUltraDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'
          }`}>
            <span className={`text-[10px] font-black tracking-[0.3em] uppercase transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Enterprise Solutions</span>
          </div>
          <h1 className={`text-6xl md:text-9xl font-display font-bold tracking-tighter leading-[0.85] mb-12 transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>
            SOLUCIONES <br /> <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-300'}>ESTRATÉGICAS.</span>
          </h1>
          <p className={`text-2xl font-light max-w-3xl leading-relaxed italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            No vendemos software empaquetado. Diseñamos la arquitectura que su empresa necesita para conectar mundos digitales. Evaluación directa por ingenieros, soluciones sin intermediarios.
          </p>
        </motion.div>
      </section>

      {/* The "Direct Access" Section */}
      <section className="px-6 max-w-7xl mx-auto mb-40">
        <div className={`rounded-[60px] p-12 md:p-24 grid lg:grid-cols-2 gap-20 items-center transition-all duration-700 ${
          isUltraDark ? 'bg-white/5 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]' : 'bg-slate-50'
        }`}>
          <div className="order-2 lg:order-1">
            <h2 className={`text-sm font-black uppercase tracking-[0.5em] mb-8 transition-colors ${isUltraDark ? 'text-cyan-400/50' : 'text-slate-300'}`}>Compromiso Senior</h2>
            <h3 className={`text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8 leading-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>
              EVALUACIÓN DIRECTA CON <span className={`italic transition-colors ${isUltraDark ? 'text-cyan-400 shadow-sm' : 'text-slate-400'}`}>EL ING. BRYAN Y EL ING. CARLOS.</span>
            </h3>
            <p className={`text-xl font-light leading-relaxed mb-10 transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
              Usted no hablará con un vendedor. Se sentará directamente con nuestros ingenieros fundadores para evaluar su entorno técnico actual y definir la ruta hacia la solución ideal. Analizamos la necesidad real para entregar exactamente lo que su empresa requiere.
            </p>
            <div className="space-y-4">
              {[
                'Análisis de entorno y arquitectura actual',
                'Detección de cuellos de botella en integraciones',
                'Plan de escalabilidad y seguridad Zero-Trust',
                'Implementación profesional certificada'
              ].map(item => (
                <div key={item} className="flex items-center space-x-3">
                  <CheckCircle2 className={`w-5 h-5 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`} />
                  <span className={`text-lg font-medium transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2 relative">
             <div className={`aspect-square rounded-[50px] shadow-2xl flex items-center justify-center relative overflow-hidden group transition-all duration-700 ${
               isUltraDark ? 'bg-black border border-white/10' : 'bg-white'
             }`}>
                <div className={`absolute inset-0 opacity-50 transition-colors ${isUltraDark ? 'bg-gradient-to-br from-cyan-900/10 to-transparent' : 'bg-gradient-to-br from-slate-50 to-white'}`}></div>
                <Users2 className={`w-40 h-40 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 relative z-10 ${
                  isUltraDark ? 'text-white/5 group-hover:text-cyan-400/10' : 'text-slate-100'
                }`} />
                <div className="absolute inset-0 flex items-center justify-center translate-y-4">
                   <div className={`p-12 rounded-[40px] shadow-2xl text-center transform -rotate-3 group-hover:rotate-0 transition-transform relative z-20 border ${
                     isUltraDark ? 'bg-white text-black border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.1)]' : 'bg-black text-white border-white/10'
                   }`}>
                      <p className={`text-3xl font-display font-bold mb-4 tracking-tighter transition-colors`}>MEETING ROOM</p>
                      <div className={`h-[1px] w-full mb-4 transition-colors ${isUltraDark ? 'bg-black/10' : 'bg-white/20'}`}></div>
                      <p className={`text-xs uppercase tracking-[0.3em] font-black transition-colors ${isUltraDark ? 'text-black/40' : 'text-slate-400'}`}>Direct Access Engineering</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="px-6 max-w-7xl mx-auto mb-40">
        <div className="grid md:grid-cols-2 gap-12">
          <div className={`p-12 border rounded-[50px] transition-all duration-500 group ${
            isUltraDark 
              ? 'bg-white/5 border-white/10 hover:border-cyan-400 shadow-[0_0_30px_rgba(0,0,0,1)]' 
              : 'border-slate-100 hover:border-black'
          }`}>
            <Layers className={`w-12 h-12 mb-8 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`} />
            <h4 className={`text-4xl font-display font-bold mb-6 tracking-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>Integraciones de Sistemas</h4>
            <p className={`text-lg font-light leading-relaxed mb-8 transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
              Expertos en hacer que plataformas que &quot;no se hablan&quot; cooperen perfectamente. Evaluamos protocolos, seguridad y latencia para crear puentes de datos inquebrantables.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Legacy to Cloud', 'API Gateways', 'DB Sync', 'mTLS Security'].map(tag => (
                <span key={tag} className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 border rounded-full transition-colors ${
                  isUltraDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'
                }`}>{tag}</span>
              ))}
            </div>
          </div>

          <div className={`p-12 border rounded-[50px] transition-all duration-500 group ${
            isUltraDark 
              ? 'bg-white/5 border-white/10 hover:border-cyan-400 shadow-[0_0_30px_rgba(0,0,0,1)]' 
              : 'border-slate-100 hover:border-black'
          }`}>
            <Cpu className={`w-12 h-12 mb-8 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-black'}`} />
            <h4 className={`text-4xl font-display font-bold mb-6 tracking-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>Middleware de Alta Gama</h4>
            <p className={`text-lg font-light leading-relaxed mb-8 transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
              Desarrollamos soluciones intermedias para procesamiento masivo de información, orquestación de servicios y validaciones complejas en tiempo real.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Event-Driven', 'Microservices', 'Real-time Ops', 'Data Integrity'].map(tag => (
                <span key={tag} className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 border rounded-full transition-colors ${
                  isUltraDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'
                }`}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Architecture Preview */}
      <section className="px-6 max-w-7xl mx-auto mb-40 overflow-hidden">
        <h3 className={`text-center text-sm font-black uppercase tracking-[0.5em] mb-20 transition-colors ${isUltraDark ? 'text-cyan-400/30' : 'text-slate-300'}`}>FLUJO DE ARQUITECTURA BWP</h3>
        <div className={`relative h-[400px] border rounded-[60px] flex items-center justify-center transition-colors duration-700 ${
          isUltraDark ? 'bg-[#050510] border-white/5 shadow-2xl' : 'bg-white border-slate-100'
        }`}>
          <div className="flex items-center space-x-12 relative z-10">
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 4 }} className={`w-24 h-24 rounded-2xl flex items-center justify-center border shadow-xl overflow-hidden relative transition-colors ${
              isUltraDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'
            }`}>
              <Globe className={`transition-colors ${isUltraDark ? 'text-cyan-400/40' : 'text-slate-300'}`} />
              <div className={`absolute inset-0 border-2 animate-pulse ${isUltraDark ? 'border-cyan-500/10' : 'border-black/5'}`}></div>
            </motion.div>
            <div className="flex flex-col space-y-4 items-center">
               <motion.div animate={{ x: [0, 40, 0] }} transition={{ repeat: Infinity, duration: 2 }} className={`w-2 h-2 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors ${
                 isUltraDark ? 'bg-cyan-400 shadow-cyan-500/50' : 'bg-black'
               }`}></motion.div>
               <div className={`w-40 h-[1px] relative transition-colors ${isUltraDark ? 'bg-white/10' : 'bg-slate-100'}`}>
                  <motion.div initial={{ x: -160 }} animate={{ x: 160 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} className={`absolute inset-0 h-[2px] -top-[1px] ${
                    isUltraDark ? 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent' : 'bg-gradient-to-r from-transparent via-black to-transparent'
                  }`}></motion.div>
               </div>
            </div>
            <motion.div className={`w-32 h-32 rounded-3xl flex items-center justify-center shadow-2xl relative transition-all duration-700 ${
              isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_50px_rgba(6,182,212,0.3)]' : 'bg-black text-white'
            }`}>
              <Cpu className="w-12 h-12" />
              <div className={`absolute -inset-4 border rounded-[40px] animate-[spin_10s_linear_infinite] transition-colors ${
                isUltraDark ? 'border-cyan-500/30' : 'border-black/10'
              }`}></div>
            </motion.div>
             <div className="flex flex-col space-y-4 items-center">
               <motion.div animate={{ x: [0, 40, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.5 }} className={`w-2 h-2 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors ${
                 isUltraDark ? 'bg-cyan-400 shadow-cyan-500/50' : 'bg-black'
               }`}></motion.div>
               <div className={`w-40 h-[1px] relative transition-colors ${isUltraDark ? 'bg-white/10' : 'bg-slate-100'}`}>
                  <motion.div initial={{ x: -160 }} animate={{ x: 160 }} transition={{ repeat: Infinity, duration: 3, ease: "linear", delay: 1 }} className={`absolute inset-0 h-[2px] -top-[1px] ${
                    isUltraDark ? 'bg-gradient-to-r from-transparent via-cyan-400 to-transparent' : 'bg-gradient-to-r from-transparent via-black to-transparent'
                  }`}></motion.div>
               </div>
            </div>
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 4, delay: 2 }} className={`w-24 h-24 rounded-2xl flex items-center justify-center border shadow-xl overflow-hidden relative transition-colors ${
              isUltraDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'
            }`}>
              <Database className={`transition-colors ${isUltraDark ? 'text-cyan-400/40' : 'text-slate-300'}`} />
              <div className={`absolute inset-0 border-2 animate-pulse ${isUltraDark ? 'border-cyan-500/10' : 'border-black/5'}`}></div>
            </motion.div>
          </div>
          {/* Subtle grid background */}
          <div className={`absolute inset-0 pointer-events-none transition-all duration-700 ${isUltraDark ? 'opacity-[0.1]' : 'opacity-[0.03]'}`} style={{ backgroundImage: `radial-gradient(circle, ${isUltraDark ? '#22d3ee' : 'black'} 1px, transparent 1px)`, backgroundSize: '30px 30px' }}></div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className={`rounded-[70px] p-12 md:p-32 text-center relative overflow-hidden transition-all duration-700 ${
          isUltraDark ? 'bg-[#0a0a0a] border border-white/5 shadow-[0_0_80px_rgba(0,0,0,1)]' : 'bg-black'
        }`}>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h2 className={`text-5xl md:text-8xl font-display font-bold tracking-tighter mb-12 transition-colors`}>
              DÉJENOS <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-500'}>EVALUAR</span> <br /> SU PRÓXIMO PASO.
            </h2>
            <p className={`text-2xl font-light mb-16 max-w-2xl mx-auto italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-white/60'}`}>
              Agende una sesión técnica hoy mismo para transformar su infraestructura digital con excelencia profesional.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-6">
              <button 
                onClick={openContactModal}
                className={`w-full md:w-auto inline-flex items-center justify-center space-x-6 px-16 py-8 rounded-full text-2xl font-bold hover:scale-105 transition-all shadow-2xl ${
                  isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_30px_rgba(6,182,212,0.4)]' : 'bg-white text-black'
                }`}
              >
                <span>Agendar Ahora</span>
                <Handshake size={32} />
              </button>
            </div>
          </motion.div>
          {/* Subtle decor */}
          <div className={`absolute top-0 right-0 w-96 h-96 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 transition-colors ${
            isUltraDark ? 'bg-cyan-500/10' : 'bg-white/5'
          }`}></div>
        </div>
      </section>
    </div>
  );
};

export default SolucionesPage;
