'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { 
  Server, 
  Cpu, 
  ShieldAlert, 
  Workflow, 
  Database, 
  ArrowUpRight,
  CloudLightning,
  Monitor,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  Zap
} from 'lucide-react';

import { useTheme } from '@/context/ThemeContext';

const ServicesPage = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  const deepServices = [
    {
      id: 'cloud',
      title: 'Arquitectura Cloud Senior',
      desc: 'No solo subimos datos a la nube; diseñamos el sistema nervioso de tu empresa. AWS Certified Solutions Architects con enfoque en Zero-Trust y resiliencia extrema.',
      features: ['Multi-Cloud Strategy', 'Serverless Orchestration', 'Cost Intelligence', 'Security Hardening'],
      icon: <Server className="w-10 h-10 text-blue-500" />
    },
    {
      id: 'software',
      title: 'Software de Grado Empresarial',
      desc: 'Software que nunca se detiene. Desde CRMs personalizados hasta plataformas de streaming masivo, construimos con código que es un activo para tu negocio.',
      features: ['Microservices Patterns', 'Real-time Engines', 'Clean Code Excellence', 'Scalable Backends'],
      icon: <Cpu className="w-10 h-10 text-purple-500" />
    },
    {
      id: 'security',
      title: 'Seguridad & Ciberdefensa',
      desc: 'Protegemos billones en datos. Auditorías de penetración, encriptación de grado militar y cumplimiento de estándares internacionales (GDPR, SOC2).',
      features: ['Threat Modeling', 'Data Encryption', 'Access Control', 'Compliance Ready'],
      icon: <ShieldAlert className="w-10 h-10 text-red-500" />
    },
    {
      id: 'integration',
      title: 'Integración Inteligente',
      desc: 'Somos expertos en hacer que sistemas que no se hablan, se comuniquen perfectamente. APIs, Webhooks y Middlewares personalizados.',
      features: ['Legacy Overhaul', 'API Ecosystems', 'Data Synchronization', 'Hybrid Cloud'],
      icon: <Workflow className="w-10 h-10 text-green-500" />
    },
    {
      id: 'mobile',
      title: 'Mobile & Desktop Mastery',
      desc: 'Experiencias nativas en cualquier pantalla. Desarrollamos apps móviles y herramientas de escritorio de alto rendimiento para el sector industrial y corporativo.',
      features: ['Native/Cross-Platform', 'Industrial UI/UX', 'Hardware Integration', 'Offline Sync'],
      icon: <Monitor className="w-10 h-10 text-yellow-500" />
    },
    {
      id: 'data',
      title: 'Data Science & DB Ops',
      desc: 'Tus datos son tu mayor poder. Optimizamos motores de base de datos para manejar tráficos masivos sin pérdida de latencia.',
      features: ['SQL/NoSQL Expert', 'Data Lakes', 'Real-time Analytics', 'Cluster Management'],
      icon: <Database className="w-10 h-10 text-teal-500" />
    }
  ];

  const serviceDetails = [
    {
      id: 'cloud',
      title: 'Arquitectura Cloud Senior',
      methodology: 'Utilizamos Infrastructure as Code (IaC) con Terraform y Pulumi para despliegues inmutables. Aplicamos GitOps para una sincronización continua entre el código y la infraestructura.',
      platforms: ['AWS (Lambda, EKS, RDS)', 'Azure (Functions, AKS, SQL)', 'Google Cloud (Cloud Run, GKE, BigQuery)'],
      security: 'Arquitectura Zero-Trust, VPC Hardening, WAF managed rules, y rotación automática de secretos mediante AWS Secrets Manager o HashiCorp Vault.',
      solutions: ['Arquitecturas Serverless de alta escala', 'Orquestación de Kubernetes (EKS/AKS/GKE)', 'Planes de Disaster Recovery Multi-Región'],
      caseStudy: 'Migración exitosa de una plataforma fintech de servidores físicos a una arquitectura serverless en AWS, logrando un ahorro del 40% en costos operativos y escalado automático de 10k a 1M de peticiones por minuto.'
    },
    {
      id: 'software',
      title: 'Software de Grado Empresarial',
      methodology: 'Domain-Driven Design (DDD) y Arquitectura Hexagonal para asegurar que el negocio sea independiente de la tecnología. TDD (Test Driven Development) para garantizar un 95%+ de cobertura.',
      platforms: ['Node.js (TypeScript)', 'Go (Golang)', 'Python (FastAPI)', 'Rust'],
      security: 'OWASP Top 10 compliance, Auditorías estáticas de código (SAST), y autenticación fuerte mediante OAuth2/OIDC.',
      solutions: ['Sistemas ERP/CRM a medida', 'Motores de procesamiento en tiempo real', 'Plataformas SaaS Multitenant'],
      caseStudy: 'Desarrollo de un motor de procesamiento de seguros que redujo el tiempo de emisión de pólizas de 3 días a 45 segundos, integrando servicios de validación de identidad en tiempo real.'
    },
    {
      id: 'security',
      title: 'Seguridad & Ciberdefensa',
      methodology: 'Continuous Security Monitoring. Implementamos ciclos de vida de desarrollo de software seguro (S-SDLC).',
      platforms: ['CrowdStrike', 'Fortinet', 'Cloudflare', 'SentinelOne'],
      security: 'Encriptación AES-256 en reposo y TLS 1.3 en tránsito. Implementación de Identity Provider (IdP) centralizados con MFA.',
      solutions: ['Auditorías de Penetración profundas', 'Hardening de servidores y redes', 'Implementación de SIEM/SOC'],
      caseStudy: 'Blindaje total para una institución bancaria regional tras un intento de ataque Ransomware, implementando políticas de Backup inmutable y aislamiento de red en menos de 48 horas.'
    },
    {
      id: 'integration',
      title: 'Integración Inteligente',
      methodology: 'Event-Driven Architecture (EDA) utilizando message brokers para desacoplar sistemas. Diseño de APIs bajo el estándar OpenAPI/Swagger.',
      platforms: ['Apache Kafka', 'RabbitMQ', 'AWS EventBridge', 'MuleSoft'],
      security: 'API Gateway con Rate Limiting, Mutual TLS (mTLS), y validación de esquemas JSON estrictos.',
      solutions: ['Sincronización de sistemas Legacy con Cloud', 'Hub de integraciones bancarias', 'Automatización de Workflows complejos'],
      caseStudy: 'Interconexión de 15 sistemas distribuidos de una cadena de retail masivo, permitiendo inventario en tiempo real en todos los canales de venta físicos y digitales.'
    },
    {
      id: 'mobile',
      title: 'Mobile & Desktop Mastery',
      methodology: 'Component-Based UI development. Enfoque en Performance y Offline-First capabilities.',
      platforms: ['React Native', 'Flutter', 'Electron (Desktop)', 'Swift/Kotlin'],
      security: 'Code Obfuscation, App Sandboxing, Secure Local Storage y Biometric Auth integration.',
      solutions: ['Apps de Control Industrial', 'Herramientas de escritorio para Data Viz', 'Aplicaciones de logística con GPS Real-time'],
      caseStudy: 'App de monitoreo para flotas de camiones que opera sin conexión en zonas rurales, sincronizando datos de telemetría mediante protocolos ligeros cuando detecta conectividad.'
    },
    {
      id: 'data',
      title: 'Data Science & DB Ops',
      methodology: 'Arquitecturas Lambda/Kappa para procesamiento de datos. Data Modeling optimizado para lecturas pesadas (CQRS).',
      platforms: ['PostgreSQL', 'MongoDB', 'Redis', 'Snowflake'],
      security: 'Data Masking, Column-level encryption, y auditorías de acceso a bases de datos (DB Activity Monitoring).',
      solutions: ['Data Lakes escalables', 'Dashboards de analítica predictiva', 'Migraciones de BD sin Downtime'],
      caseStudy: 'Optimización de una base de datos de millones de registros para una plataforma de e-commerce, reduciendo los tiempos de búsqueda de 4 segundos a 120 milisegundos mediante estrategias de indexación avanzada.'
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white min-h-screen pt-32 pb-20 selection:bg-black selection:text-white">
      {/* Hero Section */}
      <section className="px-6 max-w-7xl mx-auto mb-32">
        <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-100 px-4 py-1.5 rounded-full mb-8">
          <span className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-400">Our Core Capabilities</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-display font-bold tracking-tighter leading-[0.8] mb-12">
          INGENIERÍA <br /> <span className="text-slate-300">SIN LÍMITES.</span>
        </h1>
        <p className="text-2xl text-slate-500 font-light max-w-3xl leading-relaxed italic">
          Ofrecemos soluciones de software y nube que desafían lo convencional. Donde otros ven problemas, nosotros vemos arquitecturas por construir.
        </p>
      </section>

      {/* Grid of Services (Quick Navigation) */}
      <section className="px-6 max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-40">
        {deepServices.map((service, i) => (
          <motion.div 
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => scrollToSection(service.id)}
            className="group bg-white p-10 rounded-[40px] border border-slate-100 hover:border-black transition-all duration-500 flex flex-col items-start shadow-sm hover:shadow-2xl cursor-pointer"
          >
            <div className="mb-8 transform group-hover:scale-110 transition-transform duration-500">
              {service.icon}
            </div>
            <h2 className="text-2xl font-display font-bold mb-4 tracking-tight">{service.title}</h2>
            <p className="text-sm text-slate-500 font-light leading-relaxed mb-8 flex-grow">
              {service.desc}
            </p>
            <div className="flex items-center justify-between w-full pt-6 border-t border-slate-50">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ver Detalles</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </section>

      {/* Detailed Mini-Sections */}
      <section className="px-6 max-w-7xl mx-auto space-y-40">
        <h3 className="text-sm font-black uppercase tracking-[0.5em] text-slate-300 mb-20 text-center">ANÁLISIS PROFUNDO DE SERVICIOS</h3>
        {serviceDetails.map((detail, index) => {
          const serviceInfo = deepServices.find(s => s.id === detail.id);
          const isSecurity = detail.id === 'security';
          return (
            <motion.div 
              id={detail.id}
              key={detail.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative transition-all duration-700 ${
                isSecurity 
                  ? isUltraDark
                    ? 'bg-black text-white p-12 md:p-24 rounded-[60px] border border-cyan-500/30 shadow-[0_0_100px_rgba(6,182,212,0.2)]'
                    : 'bg-[#050505] text-white p-12 md:p-24 rounded-[60px] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)]'
                  : isUltraDark
                    ? 'bg-black/50 backdrop-blur-3xl text-white p-12 md:p-24 rounded-[60px] border border-white/10'
                    : ''
              }`}
            >
              {isSecurity && (
                <div className={`absolute top-0 right-0 p-12 blur-xl transition-opacity duration-700 ${isUltraDark ? 'opacity-20' : 'opacity-10'}`}>
                  <ShieldCheck className={`w-64 h-64 ${isUltraDark ? 'text-cyan-400' : 'text-emerald-400'}`} />
                </div>
              )}
              <div className="grid lg:grid-cols-12 gap-16 relative z-10">
                {/* Visual Sidebar */}
                <div className={`lg:col-span-1 border-r ${isSecurity || isUltraDark ? 'border-white/10' : 'border-slate-100'} hidden lg:flex flex-col items-center py-10`}>
                  <div className={`sticky top-40 transition-colors duration-700 ${
                    isSecurity 
                      ? isUltraDark ? 'opacity-60 text-cyan-400' : 'opacity-40 text-emerald-400' 
                      : isUltraDark ? 'opacity-40 text-white' : 'opacity-20'
                  }`}>
                    {serviceInfo?.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-11 space-y-16">
                  <header>
                    <div className="flex items-center space-x-4 mb-8">
                       <span className={`text-6xl font-display font-black transition-colors duration-700 ${isSecurity || isUltraDark ? 'text-white/5' : 'text-slate-100'}`}>{String(index + 1).padStart(2, '0')}</span>
                       <div className={`h-[1px] flex-grow transition-colors duration-700 ${isSecurity || isUltraDark ? 'bg-white/10' : 'bg-slate-100'}`}></div>
                    </div>
                    <h4 className={`text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6 transition-colors duration-700 ${isSecurity || isUltraDark ? 'text-white' : ''}`}>{detail.title}</h4>
                  </header>

                  <div className="grid md:grid-cols-2 gap-16">
                    <div className="space-y-10">
                      <div>
                        <h5 className={`flex items-center space-x-3 text-sm font-black uppercase tracking-widest mb-4 transition-colors duration-700 ${
                          isSecurity 
                            ? isUltraDark ? 'text-cyan-400' : 'text-emerald-400' 
                            : isUltraDark ? 'text-cyan-400' : ''
                        }`}>
                          <Terminal className="w-4 h-4" />
                          <span>Metodología</span>
                        </h5>
                        <p className={`text-lg font-light leading-relaxed italic transition-colors duration-700 ${isSecurity || isUltraDark ? 'text-white/70' : 'text-slate-500'}`}>{detail.methodology}</p>
                      </div>

                      {detail.platforms.length > 0 && (
                        <div>
                          <h5 className={`flex items-center space-x-3 text-sm font-black uppercase tracking-widest mb-4 transition-colors duration-700 ${
                            isSecurity 
                              ? isUltraDark ? 'text-cyan-400' : 'text-emerald-400' 
                              : isUltraDark ? 'text-cyan-400' : ''
                          }`}>
                            <CloudLightning className="w-4 h-4" />
                            <span>Plataformas</span>
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {detail.platforms.map(p => (
                              <span key={p} className={`px-5 py-2 transition-all duration-700 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                                isSecurity || isUltraDark 
                                  ? 'bg-white/5 border-white/10 text-white/80' 
                                  : 'bg-slate-50 border-slate-100 text-slate-900'
                              }`}>{p}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <h5 className={`flex items-center space-x-3 text-sm font-black uppercase tracking-widest mb-4 transition-colors duration-700 ${
                          isSecurity 
                            ? isUltraDark ? 'text-cyan-400' : 'text-emerald-400' 
                            : isUltraDark ? 'text-cyan-400' : ''
                        }`}>
                          <ShieldCheck className="w-4 h-4" />
                          <span>Protocolos de Seguridad</span>
                        </h5>
                        <p className={`text-lg font-light leading-relaxed transition-colors duration-700 ${isSecurity || isUltraDark ? 'text-white/70' : 'text-slate-500'}`}>{detail.security}</p>
                      </div>
                    </div>

                    <div className="space-y-10">
                       <div className={`p-10 rounded-[40px] border transition-all duration-700 ${
                         isSecurity || isUltraDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'
                       }`}>
                        <h5 className={`flex items-center space-x-3 text-sm font-black uppercase tracking-widest mb-6 transition-colors duration-700 ${
                          isSecurity 
                            ? isUltraDark ? 'text-cyan-400' : 'text-emerald-400' 
                            : isUltraDark ? 'text-cyan-400' : ''
                        }`}>
                            <Zap className="w-4 h-4" />
                            <span>Soluciones Custom</span>
                          </h5>
                          <ul className="space-y-4">
                            {detail.solutions.map(sol => (
                              <li key={sol} className={`flex items-start space-x-3 transition-colors duration-700 ${isSecurity || isUltraDark ? 'text-white/80' : 'text-slate-600'}`}>
                                <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 transition-colors duration-700 ${
                                  isSecurity 
                                    ? isUltraDark ? 'text-cyan-400' : 'text-emerald-400' 
                                    : isUltraDark ? 'text-cyan-400' : 'text-black'
                                }`} />
                                <span className="text-lg font-light leading-tight">{sol}</span>
                              </li>
                            ))}
                          </ul>
                       </div>

                       <div className={`transition-all duration-700 ${
                         isSecurity 
                           ? isUltraDark ? 'bg-cyan-500 text-black shadow-[0_0_50px_rgba(6,182,212,0.3)]' : 'bg-emerald-500 text-black' 
                           : isUltraDark ? 'bg-white text-black' : 'bg-black text-white'
                       } p-10 rounded-[40px] shadow-2xl relative overflow-hidden`}>
                          <h5 className={`text-[10px] font-black uppercase tracking-[0.3em] mb-6 transition-colors duration-700 ${
                            isSecurity || isUltraDark ? 'text-black/50' : 'text-white/50'
                          }`}>Case Study Snippet</h5>
                          <p className="text-xl font-display font-bold leading-tight mb-4 tracking-tight">Impacto Real:</p>
                          <p className={`text-lg font-light italic leading-relaxed transition-colors duration-700 ${
                            isSecurity || isUltraDark ? 'text-black/80' : 'text-white/80'
                          }`}>
                            &quot;{detail.caseStudy}&quot;
                          </p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Expertise Banner */}
      <section className="mt-40 bg-slate-50 py-32 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-16 relative z-10">
          <div className="max-w-xl">
            <h3 className="text-5xl font-display font-bold tracking-tighter mb-8 leading-tight italic text-black">
              &quot;No hay entorno demasiado complejo para nosotros.&quot;
            </h3>
            <p className="text-xl text-slate-500 font-light italic">
              — BWP Software Founders
            </p>
          </div>
          <motion.div 
            animate={{ 
              rotate: [0, 5, 0, -5, 0],
              y: [0, -10, 0, 10, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="w-64 h-64 bg-white rounded-3xl shadow-2xl flex items-center justify-center border border-slate-100"
          >
            <CloudLightning size={100} className="text-black" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;

