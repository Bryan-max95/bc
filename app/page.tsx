'use client';

import * as React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useContact } from '@/context/ContactContext';
import { 
  Cloud, 
  Database, 
  Globe, 
  Smartphone, 
  Zap, 
  Layers, 
  ChevronRight,
  ShieldCheck,
  Cpu
} from 'lucide-react';

import { useTheme } from '@/context/ThemeContext';

const Hero = () => {
  const { openContactModal } = useContact();
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  return (
    <section className={`relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden transition-colors duration-700 ${isUltraDark ? 'bg-black text-white' : 'bg-white text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className={`inline-flex items-center space-x-2 border px-3 py-1 rounded-full mb-8 transition-colors ${isUltraDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'}`}>
            <span className={`w-2 h-2 rounded-full animate-pulse ${isUltraDark ? 'bg-cyan-400' : 'bg-green-500'}`}></span>
            <span className={`text-xs font-bold tracking-widest uppercase transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>Premium Engineering Firm</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-8">
            CREAMOS EL <span className={`${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>SOFTWARE</span> QUE TU EMPRESA <span className={`underline underline-offset-8 transition-colors ${isUltraDark ? 'decoration-cyan-400/30' : 'decoration-slate-200'}`}>MERECE.</span>
          </h1>
          
          <p className={`text-xl md:text-2xl font-light leading-relaxed mb-12 max-w-2xl italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            &quot;Somos locos para buscar soluciones.&quot; Integraciones complejas, entornos cloud masivos y código de alta gama con más de 10 años de maestría.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={openContactModal}
              className={`${
                isUltraDark 
                  ? 'bg-white text-black hover:bg-cyan-400 shadow-[0_0_30px_rgba(255,255,255,0.1)]' 
                  : 'bg-black text-white hover:bg-slate-800 shadow-2xl'
              } px-10 py-5 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-2 group`}
            >
              Explorar Soluciones
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={openContactModal}
              className={`border-2 px-10 py-5 rounded-full text-lg font-bold transition-all ${
                isUltraDark 
                  ? 'border-white/10 text-white hover:bg-white/5' 
                  : 'border-slate-200 text-black hover:bg-slate-50'
              }`}
            >
              Contactar Ahora
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Background elements */}
      <div className={`absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[120px] -z-10 transition-colors duration-1000 ${
        isUltraDark ? 'bg-cyan-500/10' : 'bg-slate-50'
      }`}></div>
    </section>
  );
};

const CountUpStats = ({ value, label, suffix = "" }: { value: string, label: string, suffix?: string }) => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    const end = numericValue;
    if (isNaN(end)) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <div className={`text-center md:text-left group p-8 transition-all duration-700 rounded-[40px] border border-transparent shadow-sm hover:shadow-2xl ${
      isUltraDark 
        ? 'bg-black hover:bg-white hover:text-black border-white/5' 
        : 'bg-white hover:bg-black hover:text-white'
    }`}>
      <div className={`text-5xl md:text-7xl font-display font-bold mb-2 tracking-tighter tabular-nums ${isUltraDark ? 'text-white group-hover:text-black' : ''}`}>
        {count % 1 === 0 ? count : count.toFixed(1)}{suffix || value.replace(/[0-9.]/g, '')}
      </div>
      <div className={`text-sm font-black uppercase tracking-[0.2em] transition-colors ${
        isUltraDark ? 'text-cyan-400 group-hover:text-black' : 'text-slate-400 group-hover:text-slate-500'
      }`}>{label}</div>
    </div>
  );
};

const Stats = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  return (
    <section id="experiencia" className={`py-32 border-y overflow-hidden transition-colors duration-700 ${
      isUltraDark ? 'bg-black border-white/5' : 'bg-white border-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <CountUpStats value="10" label="Años de Experiencia" suffix="+" />
          <CountUpStats value="250" label="Proyectos" suffix="+" />
          <CountUpStats value="2" label="Ingenieros Fundadores" />
          <CountUpStats value="99.9" label="SLA de Sistema" suffix="%" />
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const services = [
    {
      title: 'Cloud Excellence',
      desc: 'Entornos AWS, Azure y Google Cloud escalables y seguros. Arquitecturas serverless y microservicios de alto rendimiento.',
      icon: <Cloud className="w-8 h-8" />,
    },
    {
      title: 'High-End Web & SaaS',
      desc: 'Plataformas web profesionales con animaciones premium y arquitecturas robustas diseñadas para escalar a millones.',
      icon: <Globe className="w-8 h-8" />,
    },
    {
      title: 'Mobile Ecosystems',
      desc: 'Apps nativas y cross-platform que ofrecen experiencias de usuario excepcionales en cualquier dispositivo.',
      icon: <Smartphone className="w-8 h-8" />,
    },
    {
      title: 'System Integration',
      desc: 'Conectamos lo desconectado. APIs, middlewares y sincronización de datos en tiempo real entre sistemas legacy y nuevos.',
      icon: <Zap className="w-8 h-8" />,
    },
    {
      title: 'Desktop Software',
      desc: 'Desarrollo de herramientas de escritorio avanzadas para control industrial y procesos corporativos críticos.',
      icon: <Layers className="w-8 h-8" />,
    },
    {
      title: 'Database Mastery',
      desc: 'Optimización de motores SQL y NoSQL. Minería de datos y seguridad de la información a nivel empresarial.',
      icon: <Database className="w-8 h-8" />,
    },
  ];

  return (
    <section id="servicios" className={`py-32 transition-colors duration-700 ${isUltraDark ? 'bg-black' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-white">
          <div className="max-w-2xl">
            <h2 className={`text-sm font-bold uppercase tracking-[0.3em] mb-4 transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Nuestros Servicios</h2>
            <h3 className={`text-5xl md:text-7xl font-display font-bold tracking-tighter transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>SOLUCIONES SIN LÍMITES.</h3>
          </div>
          <p className={`text-xl max-w-md italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            Desde el código base hasta la infraestructura cloud, dominamos cada capa del desarrollo moderno.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`p-10 rounded-3xl border transition-all group ${
                isUltraDark 
                  ? 'bg-white/5 border-white/10 hover:border-cyan-400 shadow-[0_0_50px_rgba(0,0,0,0.5)]' 
                  : 'bg-white border-slate-100 shadow-sm hover:shadow-2xl'
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-colors duration-500 ${
                isUltraDark ? 'bg-cyan-500 text-black group-hover:bg-white' : 'bg-slate-50 group-hover:bg-black group-hover:text-white'
              }`}>
                {service.icon}
              </div>
              <h4 className={`text-2xl font-bold mb-4 transition-colors ${isUltraDark ? 'text-white' : 'text-black'}`}>{service.title}</h4>
              <p className={`leading-relaxed font-light transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Founders = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const founders = [
    {
      name: 'Ing. Bryan Cárcamo',
      role: 'Senior Software Architect & Cloud Security Leader',
      description: 'Más de 10 años diseñando infraestructuras críticas. Experto en Zero Trust Architecture, DevSecOps avanzado y resiliencia en entornos AWS y Azure. Bryan es el estratega detrás de la seguridad y el escalamiento masivo de nuestros sistemas.',
      skills: ['Security Architect', 'Deep Cloud Mastery', 'Infrastructure as Code', 'Zero Trust'],
      image: 'https://picsum.photos/seed/bryan/800/1000',
    },
    {
      name: 'Ing. Carlos Alvarez',
      role: 'Senior Software Engineer & Tech Director',
      description: 'Maestro de la integración y el desarrollo a medida. Especialista en orquestación de sistemas complejos y creación de motores de software que optimizan billones de procesos para empresas de alto impacto.',
      skills: ['Enterprise Systems', 'Scalable Backend', 'API Mastermind', 'Legacy Migration'],
      image: 'https://picsum.photos/seed/carlos/800/1000',
    },
  ];

  return (
    <section id="fundadores" className={`py-32 transition-colors duration-700 ${isUltraDark ? 'bg-black' : 'bg-white'} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className={`text-sm font-bold uppercase tracking-[0.5em] mb-6 font-display transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>Elite Engineering</h2>
          <h3 className={`text-5xl md:text-8xl font-display font-bold tracking-tighter mb-8 transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>NUESTROS FUNDADORES</h3>
          <p className={`text-xl max-w-2xl mx-auto font-light leading-relaxed italic transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            &quot;Somos locos para buscar soluciones.&quot; No solo escribimos código; diseñamos el futuro digital de las grandes empresas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-24">
          {founders.map((founder, i) => (
            <motion.div 
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative group h-full flex flex-col"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] shadow-2xl mb-10">
                <Image 
                  src={founder.image} 
                  alt={founder.name}
                  fill
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="absolute bottom-8 left-8 right-8 text-white translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-sm font-light italic leading-relaxed">
                    {founder.description}
                  </p>
                </div>
              </div>
              
              <div className="flex-grow">
                <h4 className={`text-4xl font-display font-bold mb-3 transition-colors ${isUltraDark ? 'text-white' : 'text-black'}`}>{founder.name}</h4>
                <p className={`text-sm font-bold mb-8 uppercase tracking-[0.2em] transition-colors ${isUltraDark ? 'text-cyan-400' : 'text-slate-400'}`}>{founder.role}</p>
                <div className="flex flex-wrap gap-2">
                  {founder.skills.map(skill => (
                    <span key={skill} className={`px-5 py-2 border text-[10px] font-black uppercase tracking-widest rounded-full transition-colors ${
                      isUltraDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'
                    }`}>{skill}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CloudSection = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  return (
    <section id="nube" className={`py-32 relative overflow-hidden transition-colors duration-700 ${isUltraDark ? 'bg-[#0a0a1a]' : 'bg-black text-white'}`}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-sm border w-fit px-4 py-1 rounded-full font-bold uppercase tracking-[0.3em] mb-8 transition-colors ${
              isUltraDark ? 'border-cyan-500/30 text-cyan-400' : 'border-white/20 text-white/60'
            }`}>Infraestructura</h2>
            <h3 className="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-tight mb-8">
              MAESTRÍA EN <br />
              <span className={isUltraDark ? 'text-cyan-400' : 'text-blue-400'}>AWS</span>, <span className="text-orange-400">AZURE</span> & <span className={isUltraDark ? 'text-cyan-300' : 'text-green-400'}>GCP</span>
            </h3>
            <p className={`text-xl font-light leading-relaxed mb-10 max-w-xl transition-colors ${isUltraDark ? 'text-white/70' : 'text-white/60'}`}>
              Creamos entornos escalables y seguros para tu empresa. Ya sea AWS, Azure o Google, diseñamos la nube que sostiene tu crecimiento masivo. Entornos Cloud y On-Premise con seguridad militar.
            </p>
            <div className="space-y-6">
              {[
                'Arquitecturas de Alta Disponibilidad',
                'Migraciones On-Premise a Cloud',
                'Seguridad de Datos y Cumplimiento',
                'Optimización de Costos de Infraestructura'
              ].map((item, i) => (
                <div key={item} className="flex items-center space-x-4">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                    isUltraDark ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-white/10 border-white/20'
                  }`}>
                    <div className={`w-2 h-2 rounded-full transition-colors ${isUltraDark ? 'bg-cyan-400' : 'bg-white'}`}></div>
                  </div>
                  <span className={`text-lg font-medium transition-colors ${isUltraDark ? 'text-white' : ''}`}>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className={`backdrop-blur-xl p-8 rounded-3xl border flex flex-col items-center transition-all ${
                  isUltraDark ? 'bg-white/5 border-white/10' : 'bg-white/5 border-white/10'
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                    isUltraDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/10 text-blue-400'
                  }`}>
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-center">Secure</span>
                </div>
                <div className={`backdrop-blur-xl p-8 rounded-3xl border flex flex-col items-center transition-all ${
                  isUltraDark ? 'bg-white/5 border-white/10' : 'bg-white/5 border-white/10'
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                    isUltraDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/10 text-purple-400'
                  }`}>
                    <Cpu className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-center">Robust</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className={`backdrop-blur-xl p-8 rounded-3xl border flex flex-col items-center transition-all ${
                  isUltraDark ? 'bg-white/5 border-white/10' : 'bg-white/5 border-white/10'
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                    isUltraDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/10 text-yellow-400'
                  }`}>
                    <Zap className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-center">Fast</span>
                </div>
                <div className={`backdrop-blur-xl p-8 rounded-3xl border flex flex-col items-center transition-all ${
                  isUltraDark ? 'bg-white/5 border-white/10' : 'bg-white/5 border-white/10'
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                    isUltraDark ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/10 text-teal-400'
                  }`}>
                    <Globe className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-center">Global</span>
                </div>
              </div>
            </div>
            {/* Background Glow */}
            <div className={`absolute inset-0 blur-[150px] -z-10 transition-colors duration-1000 ${
              isUltraDark ? 'bg-cyan-500/20' : 'bg-blue-500/20'
            }`}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  const steps = [
    { num: '01', title: 'Consultoría Estratégica', desc: 'Analizamos tus procesos para encontrar los puntos de fricción y las oportunidades de innovación.' },
    { num: '02', title: 'Arquitectura y Diseño', desc: 'Diseñamos la estructura técnica y visual, priorizando la escalabilidad y la experiencia de usuario.' },
    { num: '03', title: 'Desarrollo de Ingeniería', desc: 'Código limpio, documentado y probado. Construimos sobre bases sólidas utilizando mejores prácticas.' },
    { num: '04', title: 'Despliegue y Optimización', desc: 'Lanzamiento en entornos controlados y monitoreo continuo para asegurar el máximo rendimiento.' },
  ];

  return (
    <section id="proceso" className={`py-32 transition-colors duration-700 ${isUltraDark ? 'bg-black' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <h3 className={`text-sm font-bold uppercase tracking-[0.5em] mb-16 text-center transition-colors ${isUltraDark ? 'text-white/30' : 'text-slate-400'}`}>NUESTRO MÉTODO</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 border-l relative group transition-colors ${isUltraDark ? 'border-white/5' : 'border-slate-100'}`}
            >
              <div className={`text-sm font-display font-black absolute top-4 right-8 text-6xl group-hover:text-slate-200 transition-colors z-0 ${
                isUltraDark ? 'text-white/5 group-hover:text-cyan-400/10' : 'text-slate-100'
              }`}>
                {step.num}
              </div>
              <div className="relative z-10">
                <h4 className={`text-2xl font-display font-bold mb-4 transition-colors ${isUltraDark ? 'text-white' : 'text-black'}`}>{step.title}</h4>
                <p className={`font-light leading-relaxed transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  const { openContactModal } = useContact();
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';
  return (
    <section className={`py-32 relative overflow-hidden transition-colors duration-700 ${isUltraDark ? 'bg-black' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className={`text-6xl md:text-9xl font-display font-bold tracking-tighter mb-12 transition-colors ${isUltraDark ? 'text-white' : 'text-slate-900'}`}>
            LISTO PARA EL <br /> <span className={isUltraDark ? 'text-cyan-400' : 'text-slate-300'}>SIGUIENTE NIVEL?</span>
          </h2>
          <p className={`text-xl md:text-2xl mb-16 max-w-2xl mx-auto transition-colors ${isUltraDark ? 'text-white/60' : 'text-slate-500'}`}>
            Hablemos de cómo BWP Software puede transformar tu visión en una realidad tecnológica de clase mundial.
          </p>
          <button 
            onClick={openContactModal}
            className={`${
              isUltraDark 
                ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_50px_rgba(6,182,212,0.4)]' 
                : 'bg-black text-white hover:bg-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.2)]'
            } px-16 py-8 rounded-full text-2xl font-bold hover:scale-105 active:scale-95 transition-all`}
          >
            Agendar Consulta
          </button>
        </motion.div>
      </div>
      {/* Abstract Design */}
      <div className={`absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t to-transparent opacity-50 transition-colors ${
        isUltraDark ? 'from-cyan-900/20' : 'from-white'
      }`}></div>
    </section>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-black selection:text-white">
      <Hero />
      <Stats />
      <Services />
      <FounderReveal />
      <CloudSection />
      <Process />
      <CTA />
    </main>
  );
}

// Special Effect Component
const FounderReveal = () => {
  const targetRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.div 
      ref={targetRef}
      style={{ scale, opacity }}
      className="mb-[-20vh]"
    >
      <Founders />
    </motion.div>
  );
};
