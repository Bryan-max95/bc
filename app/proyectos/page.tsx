'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  ExternalLink,
  ChevronRight,
  Code2,
  Globe,
  Database,
  Cloud,
  Layers,
  Layout
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

import { useTheme } from '@/context/ThemeContext';

const ProjectsPage = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const categories = ['All', 'Enterprise', 'Fintech', 'SaaS', 'Cloud', 'Mobile'];
  const [activeTab, setActiveTab] = React.useState('All');

  const projects = [
    {
      title: 'Global Fintech Engine',
      category: 'Fintech',
      desc: 'Orquestación de infraestructura cloud para procesamiento de pagos transcontinentales con seguridad Zero Trust.',
      tech: ['Next.js', 'Go', 'AWS Lambda', 'Terraform'],
      image: 'https://picsum.photos/seed/fintech/1200/800'
    },
    {
      title: 'Enterprise ERP Suite',
      category: 'Enterprise',
      desc: 'Solución a medida para la optimización de procesos de manufactura pesada con integración IoT en tiempo real.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      image: 'https://picsum.photos/seed/erp/1200/800'
    },
    {
      title: 'Secure Cloud Matrix',
      category: 'Cloud',
      desc: 'Migración masiva de sistemas on-premise a una arquitectura multicloud híbrida (Azure/GCP).',
      tech: ['Azure', 'K8s', 'DevSecOps', 'Python'],
      image: 'https://picsum.photos/seed/cloudmatrix/1200/800'
    },
    {
      title: 'High-Scale SaaS Platform',
      category: 'SaaS',
      desc: 'Plataforma de gestión de datos distribuidos para analítica predictiva en el sector retail.',
      tech: ['TypeScript', 'Rust', 'Redis', 'AWS'],
      image: 'https://picsum.photos/seed/saas/1200/800'
    }
  ];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className={`min-h-screen pt-32 pb-20 transition-colors duration-700 ${isUltraDark ? 'bg-black text-white selection:bg-cyan-400 selection:text-black' : 'bg-white text-slate-900 selection:bg-black selection:text-white'}`}>
      <section className="px-6 max-w-7xl mx-auto mb-20">
        <div className="max-w-4xl text-white">
          <h2 className={`text-sm font-black uppercase tracking-[0.5em] mb-8 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-300'}`}>Engineering Portfolio</h2>
          <h1 className={`text-6xl md:text-9xl font-display font-bold tracking-tighter leading-[0.8] mb-12 transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>
            CASOS DE <br /> <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-200'}>ÉXITO.</span>
          </h1>
          <p className={`text-2xl font-light max-w-2xl leading-relaxed italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            Desde la visión hasta la infraestructura. Aquí es donde nuestras soluciones cobran vida y transforman la realidad de nuestros clientes.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="px-6 max-w-7xl mx-auto mb-20 overflow-x-auto">
        <div className={`flex space-x-8 border-b pb-4 min-w-max transition-colors ${isUltraDark ? 'border-white/5' : 'border-slate-100'}`}>
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveTab(cat)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`text-sm font-bold uppercase tracking-widest transition-all relative pb-4 ${
                activeTab === cat 
                  ? (isUltraDark ? 'text-cyan-400' : 'text-black') 
                  : (isUltraDark ? 'text-white/20 hover:text-white/40' : 'text-slate-300 hover:text-slate-500')
              }`}
            >
              {cat}
              {activeTab === cat && (
                <motion.div layoutId="tab-underline" className={`absolute bottom-0 left-0 w-full h-0.5 ${isUltraDark ? 'bg-cyan-400' : 'bg-black'}`} />
              )}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {filteredProjects.map((project, i) => (
          <motion.div 
            key={project.title}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -8 }}
            transition={{ 
              duration: 0.5,
              layout: { duration: 0.4 }
            }}
            className="group"
          >
            <div className={`relative aspect-video rounded-[40px] overflow-hidden mb-8 shadow-lg group-hover:shadow-2xl transition-all duration-500 ${isUltraDark ? 'border border-white/5' : ''}`}>
              <Image 
                src={project.image} 
                alt={project.title}
                fill
                className={`object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ${isUltraDark ? 'opacity-80 group-hover:opacity-100' : ''}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className={`p-4 rounded-full translate-y-4 group-hover:translate-y-0 transition-all duration-500 ${isUltraDark ? 'bg-cyan-500 text-black' : 'bg-white text-black'}`}>
                  <ExternalLink className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full transition-colors ${
                  isUltraDark ? 'bg-white/5 text-cyan-400 border border-white/10' : 'bg-slate-100'
                }`}>{project.category}</span>
                <div className={`flex-grow h-[1px] transition-colors ${isUltraDark ? 'bg-white/5' : 'bg-slate-100'}`}></div>
              </div>
              <h3 className={`text-3xl font-display font-bold mb-4 tracking-tight transition-colors group-hover:underline underline-offset-4 ${
                isUltraDark ? 'text-white decoration-cyan-400/30' : 'text-slate-900 decoration-slate-200'
              }`}>{project.title}</h3>
              <p className={`text-lg font-light mb-8 italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>{project.desc}</p>
              <div className="flex flex-wrap gap-4">
                {project.tech.map(t => (
                  <span key={t} className={`text-xs font-bold transition-colors ${isUltraDark ? 'text-cyan-400/40' : 'text-slate-400'}`}>#{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="px-6 max-w-7xl mx-auto mt-40">
        <div className={`flex flex-col md:flex-row justify-between items-end gap-12 border-t pt-20 transition-colors ${
          isUltraDark ? 'border-white/5' : 'border-slate-100'
        }`}>
          <div className="max-w-xl text-white">
            <h2 className={`text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8 leading-tight transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>¿TIENES UN DESAFÍO <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-300'}>IMPOSIBLE?</span></h2>
            <p className={`text-xl font-light transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>Cuéntanos sobre tu proyecto. Estamos listos para diseñar la solución que tu empresa necesita para dominar su industria.</p>
          </div>
          <Link 
            href="/"
            className={`px-12 py-6 rounded-full text-xl font-bold flex items-center space-x-4 hover:scale-105 active:scale-95 transition-all shadow-2xl ${
              isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_30px_rgba(6,182,212,0.4)]' : 'bg-black text-white'
            }`}
          >
            <span>Hablemos Hoy</span>
            <ChevronRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
