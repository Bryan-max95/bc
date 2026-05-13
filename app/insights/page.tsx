'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ShieldCheck, Cloud, Cpu, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const insights = [
  {
    category: 'Ciberseguridad',
    title: 'Resiliencia contra Ransomware en el sector bancario de Honduras',
    date: 'Mayo 2026',
    author: 'Ing. Bryan Cárcamo',
    icon: <ShieldCheck className="text-black" />,
    readTime: '8 min'
  },
  {
    category: 'Cloud Architecture',
    title: 'Migración Multi-Región: Por qué la latencia ya no es una excusa',
    date: 'Abril 2026',
    author: 'Ing. Carlos Alvarez',
    icon: <Cloud className="text-black" />,
    readTime: '6 min'
  },
  {
    category: 'Infraestructura',
    title: 'El futuro del Edge Computing en la industria 4.0',
    date: 'Marzo 2026',
    author: 'Ing. Bryan Cárcamo',
    icon: <Cpu className="text-black" />,
    readTime: '10 min'
  }
];

const InsightsPage = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-black selection:text-white">
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-100 px-4 py-1.5 rounded-full mb-8">
          <BookOpen size={14} className="text-slate-400" />
          <span className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-400">Engineering Insights</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-display font-bold tracking-tighter leading-[0.85] mb-12">
          LA AUTORIDAD <br /> <span className="text-slate-300">COMPARTIDA.</span>
        </h1>
        <p className="text-2xl text-slate-500 font-light max-w-3xl leading-relaxed italic">
          Analizamos los desafíos tecnológicos más críticos de la región. Más que artículos, compartimos nuestra metodología de guerra en el entorno digital.
        </p>
      </section>

      <section className="px-6 max-w-7xl mx-auto space-y-12">
        {insights.map((post, i) => (PostComponent(post, i)))}
      </section>
    </div>
  );
};

const PostComponent = (post: any, i: number) => (
  <motion.div 
    key={post.title}
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: i * 0.1 }}
    viewport={{ once: true }}
    className="group bg-white border border-slate-100 p-12 rounded-[50px] hover:border-black transition-all flex flex-col md:flex-row items-center justify-between gap-8 cursor-pointer shadow-sm hover:shadow-2xl"
  >
    <div className="flex items-center space-x-8">
      <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all transform group-hover:rotate-12">
        {post.icon}
      </div>
      <div>
        <div className="flex items-center space-x-4 mb-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{post.category}</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
          <span className="text-[10px] font-bold text-slate-400">{post.readTime} lectura</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-2 group-hover:italic transition-all">{post.title}</h2>
        <div className="text-sm font-medium text-slate-400 italic">Por {post.author} • {post.date}</div>
      </div>
    </div>
    <div className="w-16 h-16 border border-slate-100 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
      <ArrowRight className="group-hover:translate-x-1 transition-transform" />
    </div>
  </motion.div>
);

export default InsightsPage;
