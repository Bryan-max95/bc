'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Mail, Send, CheckCircle2, FileUp } from 'lucide-react';
import { useContact } from '@/context/ContactContext';

import { useTheme } from '@/context/ThemeContext';

const ContactModal = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const { isOpen, closeContactModal } = useContact();
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        closeContactModal();
      }, 3000);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 py-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeContactModal}
          className={`absolute inset-0 backdrop-blur-md transition-colors duration-700 ${isUltraDark ? 'bg-black/90' : 'bg-black/60'}`}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className={`relative w-full max-w-5xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row transition-all duration-700 ${
            isUltraDark ? 'bg-black border border-white/5' : 'bg-white'
          }`}
        >
          {/* Left Side: Info */}
          <div className={`md:w-1/3 p-12 flex flex-col justify-between transition-colors duration-700 ${
            isUltraDark ? 'bg-[#050510] text-white border-r border-white/5' : 'bg-black text-white'
          }`}>
            <div>
              <h2 className={`text-4xl font-display font-bold tracking-tighter mb-8 italic transition-colors`}>
                CONTÁCTENOS <br /> <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-500'}>DIRECTO.</span>
              </h2>
              <p className={`font-light mb-12 italic leading-relaxed transition-colors ${isUltraDark ? 'text-white/40' : 'text-slate-400'}`}>
                Hable con los ingenieros que construirán su solución. Sin intermediarios, sin demoras.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4 group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    isUltraDark ? 'bg-white/5 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black' : 'bg-white/10 group-hover:bg-white group-hover:text-black'
                  }`}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className={`text-[10px] uppercase tracking-widest font-black mb-1 transition-colors ${isUltraDark ? 'text-cyan-400/50' : 'text-slate-500'}`}>Ing. Bryan Cárcamo</p>
                    <p className="text-lg font-bold transition-colors">+504 9999-9999</p>
                    <p className={`text-xs transition-colors ${isUltraDark ? 'text-white/30' : 'text-slate-400'}`}>Cloud & Security Architect</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    isUltraDark ? 'bg-white/5 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black' : 'bg-white/10 group-hover:bg-white group-hover:text-black'
                  }`}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className={`text-[10px] uppercase tracking-widest font-black mb-1 transition-colors ${isUltraDark ? 'text-cyan-400/50' : 'text-slate-500'}`}>Ing. Carlos Alvarez</p>
                    <p className="text-lg font-bold transition-colors">+504 8888-8888</p>
                    <p className={`text-xs transition-colors ${isUltraDark ? 'text-white/30' : 'text-slate-400'}`}>Senior Software Engineer</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    isUltraDark ? 'bg-white/5 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black' : 'bg-white/10 group-hover:bg-white group-hover:text-black'
                  }`}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className={`text-[10px] uppercase tracking-widest font-black mb-1 transition-colors ${isUltraDark ? 'text-cyan-400/50' : 'text-slate-500'}`}>Email Corporativo</p>
                    <p className="text-lg font-bold transition-colors">contact@bwpsoftware.io</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`pt-12 text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${isUltraDark ? 'text-cyan-400/30' : 'text-slate-500'}`}>
              BWP SOFTWARE | ELITE ENGINEERING
            </div>
          </div>

          {/* Right Side: Form */}
          <div className={`md:w-2/3 p-12 md:p-20 relative transition-colors duration-700 ${isUltraDark ? 'bg-black text-white' : 'bg-white'}`}>
            <button 
              onClick={closeContactModal}
              className={`absolute top-8 right-8 transition-colors ${isUltraDark ? 'text-white/20 hover:text-cyan-400' : 'text-slate-400 hover:text-black'}`}
            >
              <X size={32} />
            </button>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center"
              >
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-8 transition-all ${
                  isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_40px_rgba(6,182,212,0.4)]' : 'bg-black text-white'
                }`}>
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-4xl font-display font-bold tracking-tighter mb-4">¡MENSAJE ENVIADO!</h3>
                <p className={`text-xl font-light italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
                  Evaluaremos su solicitud y Bryan o Carlos se pondrán en contacto pronto.
                </p>
              </motion.div>
            ) : (
              <div className="h-full">
                <h3 className="text-3xl font-display font-bold tracking-tighter mb-10 uppercase transition-colors">Detalles del Proyecto</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Nombre Completo</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Ej. Juan Pérez"
                        className={`w-full border rounded-2xl p-4 focus:outline-none transition-all ${
                          isUltraDark ? 'bg-white/5 border-white/10 focus:border-cyan-400 text-white placeholder:text-white/20' : 'bg-slate-50 border-slate-100 focus:border-black'
                        }`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Correo Electrónico</label>
                      <input 
                        required
                        type="email" 
                        placeholder="juan@empresa.com"
                        className={`w-full border rounded-2xl p-4 focus:outline-none transition-all ${
                          isUltraDark ? 'bg-white/5 border-white/10 focus:border-cyan-400 text-white placeholder:text-white/20' : 'bg-slate-50 border-slate-100 focus:border-black'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Servicio de Interés</label>
                    <select className={`w-full border rounded-2xl p-4 focus:outline-none transition-all appearance-none cursor-pointer ${
                      isUltraDark ? 'bg-black border-white/10 focus:border-cyan-400 text-white' : 'bg-slate-50 border-slate-100 focus:border-black'
                    }`}>
                      <option>Integración de Sistemas</option>
                      <option>Arquitectura Cloud & Seguridad</option>
                      <option>Desarrollo SaaS Premium</option>
                      <option>Auditoría de Sistemas</option>
                      <option>Otro Desafío Imposible</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Mensaje / Desafío Técnico</label>
                    <textarea 
                      required
                      placeholder="Describa brevemente la necesidad o el problema que desea resolver..."
                      rows={4}
                      className={`w-full border rounded-2xl p-4 focus:outline-none transition-all resize-none ${
                        isUltraDark ? 'bg-white/5 border-white/10 focus:border-cyan-400 text-white placeholder:text-white/20' : 'bg-slate-50 border-slate-100 focus:border-black'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-6 pt-4">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className={`w-full md:w-auto px-12 py-5 rounded-full text-lg font-bold flex items-center justify-center space-x-3 hover:scale-105 transition-all shadow-xl disabled:opacity-50 disabled:scale-100 ${
                        isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_30px_rgba(6,182,212,0.4)]' : 'bg-black text-white'
                      }`}
                    >
                      {isSubmitting ? (
                        <div className={`w-6 h-6 border-2 rounded-full animate-spin ${isUltraDark ? 'border-black/30 border-t-black' : 'border-white/30 border-t-white'}`}></div>
                      ) : (
                        <>
                          <span>Enviar a Evaluación</span>
                          <Send size={20} />
                        </>
                      )}
                    </button>
                    <div className={`flex items-center space-x-2 italic text-sm transition-colors ${isUltraDark ? 'text-cyan-400/40' : 'text-slate-400'}`}>
                      <FileUp size={16} />
                      <span>Se evaluará el entorno post-contacto</span>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ContactModal;
