'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu,
  X,
  Moon,
  Sun,
  Globe
} from 'lucide-react';

import { useContact } from '@/context/ContactContext';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

const NavbarWrapper = () => {
  const { openContactModal } = useContact();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, languages } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [langMenuOpen, setLangMenuOpen] = React.useState(false);
  const pathname = usePathname();

  const isUltraDark = theme === 'ultra-dark';

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Soluciones', href: '/soluciones' },
    { name: 'Implementación', href: '/implementacion' },
    { name: 'Proyectos', href: '/proyectos' },
    { name: 'Nosotros', href: '/nosotros' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 ${
        scrolled 
          ? isUltraDark 
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl'
            : 'bg-white/90 backdrop-blur-xl border-b border-slate-200 py-3 shadow-sm' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className={`flex items-center space-x-3 cursor-pointer group ${isUltraDark ? 'text-white' : 'text-black'}`}>
          <div className={`w-10 h-10 ${isUltraDark ? 'bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'bg-black shadow-lg'} flex items-center justify-center rounded-xl group-hover:rotate-6 transition-transform`}>
            <span className={`${isUltraDark ? 'text-black' : 'text-white'} font-display font-bold text-xl inline-block transform -skew-x-6`}>B</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">BWP SOFTWARE</span>
        </Link>
        
        <div className={`hidden md:flex items-center space-x-10 ${isUltraDark ? 'text-white' : 'text-black'}`}>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`text-xs font-bold uppercase tracking-widest transition-colors relative group ${
                pathname === link.href 
                  ? isUltraDark ? 'text-cyan-400' : 'text-black' 
                  : isUltraDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-black'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 transition-all ${
                isUltraDark ? 'bg-cyan-400' : 'bg-black'
              } ${
                pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          ))}

          <div className="relative">
            <button 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className={`p-2 rounded-full transition-all flex items-center space-x-2 ${
                isUltraDark 
                  ? 'bg-white/5 text-cyan-400 hover:bg-white/10' 
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
              aria-label="Language"
            >
              <Globe size={20} />
              <span className="text-[10px] font-black uppercase tracking-tighter">{language}</span>
            </button>
            <AnimatePresence>
              {langMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute top-full right-0 mt-4 w-48 rounded-3xl overflow-hidden border shadow-2xl z-[60] ${
                    isUltraDark ? 'bg-black border-white/10' : 'bg-white border-slate-100'
                  }`}
                >
                  <div className="p-2 space-y-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => {
                          setLanguage(lang.id);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          language === lang.id 
                            ? isUltraDark ? 'bg-cyan-500 text-black' : 'bg-black text-white'
                            : isUltraDark ? 'text-white/60 hover:bg-white/5' : 'text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        <span>{lang.name}</span>
                        <span className="opacity-50">{lang.id.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-all ${
              isUltraDark 
                ? 'bg-white/5 text-cyan-400 hover:bg-white/10' 
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
            }`}
            aria-label="Toggle Theme"
          >
            {isUltraDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button 
            onClick={openContactModal}
            className={`${
              isUltraDark 
                ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                : 'bg-black text-white hover:bg-slate-800'
            } px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-xl hover:shadow-2xl active:scale-95`}
          >
            Contactar
          </button>
        </div>

        <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden flex flex-col shadow-2xl overflow-hidden transition-colors duration-500 ${
              isUltraDark ? 'bg-black border-b border-white/10' : 'bg-white border-b border-slate-100'
            }`}
          >
            <div className="p-8 space-y-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-2xl font-display font-bold tracking-tight block transition-all ${
                    pathname === link.href 
                      ? isUltraDark ? 'pl-4 border-l-4 border-cyan-400 text-cyan-400' : 'pl-4 border-l-4 border-black text-black' 
                      : isUltraDark ? 'hover:pl-2 text-white/40' : 'hover:pl-2 text-slate-500'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className={`flex items-center justify-between pt-4 border-t transition-colors ${isUltraDark ? 'border-white/10' : 'border-slate-100'}`}>
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={toggleTheme}
                    className={`p-3 rounded-xl transition-all ${
                      isUltraDark 
                        ? 'bg-white/5 text-cyan-400' 
                        : 'bg-slate-50 text-slate-500'
                    }`}
                  >
                    {isUltraDark ? <Sun size={24} /> : <Moon size={24} />}
                  </button>
                  <div className="relative">
                    <button 
                      onClick={() => setLangMenuOpen(!langMenuOpen)}
                      className={`p-3 rounded-xl transition-all flex items-center space-x-2 ${
                        isUltraDark 
                          ? 'bg-white/5 text-cyan-400' 
                          : 'bg-slate-50 text-slate-500'
                      }`}
                    >
                      <Globe size={24} />
                      <span className="text-xs font-black uppercase">{language}</span>
                    </button>
                  </div>
                </div>
              </div>

              {langMenuOpen && (
                <div className="grid grid-cols-2 gap-2 pb-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        setLanguage(lang.id);
                        setLangMenuOpen(false);
                      }}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        language === lang.id 
                          ? isUltraDark ? 'bg-cyan-500 text-black' : 'bg-black text-white'
                          : isUltraDark ? 'bg-white/5 text-white/60' : 'bg-slate-50 text-slate-500'
                      }`}
                    >
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}

              <button 
                onClick={() => { setIsOpen(false); openContactModal(); }}
                className={`${
                  isUltraDark ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' : 'bg-black text-white'
                } w-full py-5 rounded-2xl text-lg font-bold shadow-lg mt-4`}
              >
                Contactar Ahora
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavbarWrapper;
