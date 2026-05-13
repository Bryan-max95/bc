'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export const WhatsAppFloating = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  return (
    <motion.a
      href="https://wa.me/50499999999"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`fixed bottom-8 right-8 z-[100] w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
        isUltraDark 
          ? 'bg-cyan-500 text-black shadow-[0_0_30px_rgba(6,182,212,0.5)] border border-cyan-400/50' 
          : 'bg-emerald-500 text-white shadow-[0_10px_30px_rgba(16,185,129,0.3)]'
      }`}
    >
      <MessageCircle size={32} />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isUltraDark ? 'bg-white' : 'bg-white'}`}></span>
        <span className={`relative inline-flex rounded-full h-4 w-4 ${isUltraDark ? 'bg-cyan-300' : 'bg-emerald-200'}`}></span>
      </span>
    </motion.a>
  );
};
