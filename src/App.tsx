import {
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileSpreadsheet,
  Github,
  Globe,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wallet,
  Wrench,
} from 'lucide-react';
import { HeroCanvas3D } from './components/HeroCanvas3D';
import { ApkSimulatorSection } from './components/ApkSimulatorSection';
import { ProjectQuoter } from './components/ProjectQuoter';

const WHATSAPP_NUMBER = '584142047037';
const WHATSAPP_DISPLAY = '+58 414-2047037';
const GITHUB_URL = 'https://github.com/ronnylopez25';

interface ProjectItem {
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: 'Dulce Samantha — ERP/POS & PWA con Agente IA',
    badge: 'En Producción • PWA + IA',
    badgeColor: 'border-pink-500/30 bg-pink-500/10 text-pink-300',
    description:
      'Sistema integral de gestión gastronómica y punto de venta instalable (PWA). Calcula costos exactos de recetas, controla encargos y abonos multimoneda, genera reportes contables en Excel/PDF e integra un Agente Operativo con Google Gemini Function Calling y control por voz.',
    highlights: [
      'Asistente operativo con IA (Gemini API) en Vercel Serverless sin exponer claves',
      'Exportación instantánea a Excel (.xlsx) y estados financieros en PDF',
      'Sincronización en la nube con Supabase PostgreSQL + respaldo local',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Gemini API', 'ExcelJS / jsPDF'],
    liveUrl: 'https://dulce-samantha-app.vercel.app',
    liveLabel: 'Abrir App en Vivo',
    repoUrl: 'https://github.com/ronnylopez25/dulce-samantha-app',
  },
  {
    title: 'Transferencias Ronny y Dailer — Fintech PWA',
    badge: 'En Producción • Fintech Remesas',
    badgeColor: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    description:
      'Plataforma Fintech Mobile-First para remesas internacionales Brasil (PIX) ⇄ Venezuela (VES). Incluye calculadora bidireccional por tramos en tiempo real, interfaz 3D Tilt bilingüe (ES/PT), muro de comprobantes verificados y panel administrativo privado.',
    highlights: [
      'Calculadora bidireccional instantánea con reglas dinámicas administrables',
      'Panel administrativo protegido (Tasas, Reglas, Comprobantes y Bóveda)',
      'Cierre directo de órdenes estructuradas hacia WhatsApp Business',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Supabase Auth & Storage', 'PWA', 'Vercel'],
    liveUrl: 'https://transferencias-ronny-y-dailer.vercel.app',
    liveLabel: 'Abrir Web en Vivo',
    repoUrl: 'https://github.com/ronnylopez25/transferencias-ronny-y-dailer',
  },
  {
    title: 'SuperDolar — App Android (APK) + Servidor de Licencias',
    badge: 'Android Nativo + Cloud API',
    badgeColor: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    description:
      'Aplicación móvil nativa Android desarrollada en Kotlin/XML conectada a un backend propio en PHP 8.2, PostgreSQL y Docker desplegado en Render para control de dispositivos (device_id), pruebas gratuitas automáticas de 3 días y gestión de suscripciones.',
    highlights: [
      'API REST JSON tipada para registro, validación y sincronización de licencias',
      'Panel web administrativo para activar, extender o bloquear accesos al instante',
      'Contenedor Docker con PHP 8.2 + PDO PostgreSQL SSL listo para Render',
    ],
    stack: ['Kotlin', 'XML (Android Studio)', 'PHP 8.2', 'PostgreSQL', 'Docker', 'Render Cloud'],
    liveUrl: '#simulador-apk',
    liveLabel: 'Probar Simulador & Demo',
    repoUrl: 'https://github.com/ronnylopez25/SuperDolar',
  },
  {
    title: 'Planeta Vivo — Sistema CRUD Administrativo & Auditoría',
    badge: 'Full-Stack PHP 8 + MySQL',
    badgeColor: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    description:
      'Portal institucional y sistema administrativo CRUD multi-tabla construido en PHP 8 nativo con tipado estricto y PDO MySQL. Incorpora control de acceso basado en roles (RBAC), sesiones seguras y bitácora completa de auditoría.',
    highlights: [
      'Sentencias preparadas reales (PDO) contra inyección SQL y hash criptográfico',
      'Gestión diferenciada de roles (Administrador / Operador) y módulo de usuarios',
      'Bitácora histórica de auditoría para trazabilidad de cada cambio operativo',
    ],
    stack: ['PHP 8 (strict_types)', 'MySQL', 'PDO', 'RBAC', 'Auditoría SQL', 'HTML5 / CSS3'],
    repoUrl: 'https://github.com/ronnylopez25/planeta-vivo-crud',
  },
  {
    title: 'Nexus Inventario & Analítica Multimoneda API',
    badge: 'Backend Python + MongoDB',
    badgeColor: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    description:
      'API REST asíncrona de alto rendimiento para control de stock comercial, alertas automáticas de reposición, ventas multimoneda (USDT Binance, PayPal, PIX, USD, VES) y métricas ejecutivas mediante MongoDB Aggregation Pipelines.',
    highlights: [
      'Operaciones 100% asíncronas con FastAPI, Motor y validación Pydantic v2',
      'Descuento atómico de inventario y cálculo automático de márgenes en USD',
      'Entorno reproducible con Docker Compose, documentación Swagger y Pytest',
    ],
    stack: ['Python 3.12', 'FastAPI', 'MongoDB 7', 'Motor Async', 'Docker Compose', 'Pytest'],
    repoUrl: 'https://github.com/ronnylopez25/nexus-inventario-python-mongodb',
  },
];

const STACK_ITEMS = [
  { category: 'Frontend, PWAs & 3D UI', items: ['React 19 / Vite', 'TypeScript / JavaScript', 'Tailwind CSS / Framer Motion', 'PWAs Instalables & Canvas 3D'] },
  { category: 'Móvil Android (APK)', items: ['Kotlin & Layouts XML', 'Android Studio & Gradle', 'Conversión Web ➔ APK Nativa', 'APIs REST & Licencias por Dispositivo'] },
  { category: 'Backend & Bases de Datos', items: ['PHP 8 (PDO) & MySQL', 'Supabase (PostgreSQL / Auth / Storage)', 'Python (FastAPI) & MongoDB', 'Node.js / Express REST APIs'] },
  { category: 'IA, Reportes & Cloud', items: ['Google Gemini API (Function Calling)', 'Exportación ExcelJS & jsPDF', 'Vercel Serverless & Edge', 'Docker & Render Cloud'] },
];

export default function App() {
  const directWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola Ronny, revisé tu portafolio web y me gustaría conversar sobre un proyecto.'
  )}`;

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 relative">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#050811]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#inicio" className="flex items-center gap-2.5">
            <img
              src="/ronny-perfil.jpg"
              alt="Ronny Yomergy López"
              className="h-9 w-9 rounded-xl object-cover border border-cyan-400/50 shadow-md shadow-cyan-500/20"
            />
            <div>
              <span className="font-extrabold tracking-tight text-white text-sm sm:text-base">Ronny López</span>
              <span className="hidden sm:inline-block ml-2 text-xs text-cyan-400 font-mono">
                Web • PWA • Android APK
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#proyectos" className="hover:text-cyan-300 transition">Proyectos en Vivo</a>
            <a href="#simulador-apk" className="hover:text-emerald-300 transition">Demo APK</a>
            <a href="#servicios" className="hover:text-cyan-300 transition">Servicios por Proyecto</a>
            <a href="#cotizador" className="hover:text-cyan-300 transition">Cotizador</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub ronnylopez25"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-slate-600 hover:text-white transition"
            >
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 transition shadow-md shadow-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4 fill-slate-950" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section with Interactive 3D Canvas */}
      <section id="inicio" className="relative overflow-hidden bg-grid-pattern pt-14 pb-20 sm:pt-20 sm:pb-28">
        <HeroCanvas3D />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              Disponible para Proyectos Freelance Rápidos y Empleo Remoto • Cobros USDT (Binance) / PayPal
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-5">
              <div className="relative shrink-0 self-start">
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500 via-emerald-400 to-blue-500 opacity-70 blur-sm" />
                <img
                  src="/ronny-perfil.jpg"
                  alt="Ronny Yomergy López — Desarrollador Full-Stack y Android"
                  className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-3xl object-cover border-2 border-cyan-300/60 bg-slate-100 shadow-2xl"
                />
                <span
                  title="Disponible ahora"
                  className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#050811]"
                >
                  <span className="h-3.5 w-3.5 rounded-full bg-emerald-400" />
                </span>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                  Ronny Yomergy López
                </h1>
                <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent text-xl sm:text-3xl lg:text-[2.15rem] font-extrabold">
                  Desarrollador Web, PWAs y Aplicaciones Android (APK)
                </span>
              </div>
            </div>

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Ingeniería en Sistemas (<strong className="text-white">UNEFA — 7° Semestre</strong>) y experiencia independiente desde <strong className="text-white">2021</strong> con aplicaciones reales en producción. Construyo{' '}
              <strong className="text-cyan-300">sistemas administrativos, tiendas/catálogos, plataformas Fintech, asistentes con IA (Gemini)</strong> y{' '}
              <strong className="text-emerald-300">convierto tu web o negocio en App Android (.APK)</strong> lista para vender.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-xl shadow-cyan-500/20 hover:brightness-110 transition"
              >
                <MessageCircle className="h-4 w-4 fill-slate-950" />
                Contratar / Cotizar por WhatsApp
              </a>
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-white hover:border-cyan-400/60 transition"
              >
                Ver Sistemas en Producción <ArrowUpRight className="h-4 w-4 text-cyan-400" />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/80 px-5 py-3.5 text-sm font-semibold text-slate-300 hover:text-white hover:border-slate-600 transition"
              >
                <Github className="h-4 w-4" /> @ronnylopez25
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {[
                { label: 'Apps en Producción', value: 'Vercel & Render', icon: Globe },
                { label: 'Modalidad Favorita', value: 'Pago por Proyecto', icon: Rocket },
                { label: 'Integración IA & Datos', value: 'Gemini + Excel/PDF', icon: Bot },
                { label: 'Pagos Internacionales', value: 'USDT / PayPal', icon: Wallet },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-3.5 backdrop-blur-sm"
                >
                  <stat.icon className="h-4 w-4 text-cyan-400 mb-1.5" />
                  <div className="text-sm font-extrabold text-white">{stat.value}</div>
                  <div className="text-[11px] text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="proyectos" className="py-20 border-t border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Layers className="h-3.5 w-3.5" />
                Portafolio Verificable
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
                Proyectos Destacados en Producción y GitHub
              </h2>
              <p className="mt-2 text-slate-400 max-w-2xl">
                Cada proyecto resuelve problemas comerciales reales: ventas, remesas, control de inventario, licenciamiento móvil Android e inteligencia artificial.
              </p>
            </div>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-cyan-400/50 transition"
            >
              <Github className="h-4 w-4" /> Ver todos los repositorios
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.title}
                className={`card-3d-hover flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900/85 to-[#080c19] p-6 sm:p-7 ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${project.badgeColor}`}>
                      {project.badge}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                      <Code2 className="h-3.5 w-3.5 text-cyan-400" /> Código auditado
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-white leading-snug">{project.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">{project.description}</p>

                  <ul className="mt-4 space-y-1.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith('http') ? '_blank' : undefined}
                      rel={project.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-cyan-400 transition"
                    >
                      {project.liveLabel || 'Ver Demo en Vivo'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500 hover:text-white transition"
                  >
                    <Github className="h-3.5 w-3.5" /> Repositorio GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Android APK & SuperDolar Video Section */}
      <ApkSimulatorSection whatsappNumber={WHATSAPP_NUMBER} />

      {/* Servicios Rápidos por Proyecto */}
      <section id="servicios" className="py-20 border-t border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Soluciones Listas para Vender
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
              Servicios Rápidos por Proyecto
            </h2>
            <p className="mt-2 text-slate-400">
              Sin burocracia ni esperas eternas. Acordamos alcance claro, plazos cortos y entregas funcionales verificables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: Smartphone,
                accent: 'from-emerald-500/20 to-cyan-500/5 border-emerald-500/30 text-emerald-400',
                tag: 'Servicio A • Entrega 2–4 días',
                title: 'Convertir tu Web o Negocio en App Android (APK)',
                points: [
                  'Transformo tu tienda, sistema web o catálogo en una aplicación Android instalable (.APK).',
                  'Desarrollo nativo Kotlin/XML o contenedor híbrido optimizado con Splash Screen e icono propio.',
                  'Opcional: sistema de licencias/suscripciones por dispositivo como SuperDolar.',
                ],
                ctaMsg: 'Hola Ronny, me interesa el Servicio A: Convertir mi web o negocio en App Android (APK).',
              },
              {
                icon: FileSpreadsheet,
                accent: 'from-cyan-500/20 to-blue-500/5 border-cyan-500/30 text-cyan-400',
                tag: 'Servicio B • Llave en Mano',
                title: 'Sistemas Web Administrativos, Tiendas y PWAs a Medida',
                points: [
                  'Paneles de inventario, POS, ventas, remesas, catálogos con carrito a WhatsApp y gestión de clientes.',
                  'Base de datos segura en la nube (Supabase PostgreSQL / MySQL / MongoDB) y login por roles.',
                  'Reportes descargables en Excel/PDF e integración de asistentes con IA (Gemini API).',
                ],
                ctaMsg: 'Hola Ronny, me interesa el Servicio B: Crear un sistema web administrativo / tienda / PWA a medida.',
              },
              {
                icon: Wrench,
                accent: 'from-violet-500/20 to-cyan-500/5 border-violet-500/30 text-violet-400',
                tag: 'Servicio C • Respuesta 24–48h',
                title: 'Optimización, Modernización y Corrección de Errores',
                points: [
                  'Solución rápida de fallos en sistemas PHP 8, MySQL, JavaScript, TypeScript o React.',
                  'Rediseño responsive moderno para páginas lentas o desactualizadas en móviles.',
                  'Configuración de despliegue en Vercel, Render, Docker, APIs REST y variables seguras.',
                ],
                ctaMsg: 'Hola Ronny, me interesa el Servicio C: Optimización o corrección de errores en mi sistema web.',
              },
            ].map((srv) => (
              <div
                key={srv.title}
                className="card-3d-hover flex flex-col justify-between rounded-3xl border border-slate-800 bg-slate-900/60 p-7"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${srv.accent}`}>
                      <srv.icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-800/90 px-3 py-1 text-[11px] font-mono text-slate-300">
                      {srv.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white leading-snug">{srv.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                    {srv.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(srv.ctaMsg)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-xs font-extrabold text-cyan-200 hover:bg-cyan-500 hover:text-slate-950 transition"
                >
                  Solicitar este servicio por WhatsApp <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack Destacado */}
      <section className="py-16 border-t border-slate-800/80 bg-[#070b17]/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
                <Cpu className="h-7 w-7 text-cyan-400" /> Stack Tecnológico & Herramientas
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Tecnologías modernas probadas en entornos reales de producción.
              </p>
            </div>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs text-slate-300">
              <Wallet className="h-4 w-4 text-emerald-400" />
              <span>
                Pagos internacionales aceptados: <strong className="text-white">Binance (USDT)</strong> y{' '}
                <strong className="text-white">PayPal</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STACK_ITEMS.map((group) => (
              <div key={group.category} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">
                  <Terminal className="h-3.5 w-3.5" />
                  {group.category}
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-200 font-medium">
                      <Database className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quoter */}
      <ProjectQuoter whatsappNumber={WHATSAPP_NUMBER} />

      {/* Footer */}
      <footer className="border-t border-slate-800/90 bg-[#04060d] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-extrabold text-white text-lg">Ronny López</div>
            <p className="text-xs text-slate-400 mt-1">
              Desarrollador Web Full-Stack, PWAs y Aplicaciones Android (APK) • Ingeniería en Sistemas
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
            >
              <Github className="h-4 w-4" /> github.com/ronnylopez25
            </a>
            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Button */}
      <a
        href={directWhatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-slate-950 font-extrabold text-xs sm:text-sm shadow-2xl shadow-emerald-500/40 hover:scale-105 transition"
      >
        <MessageCircle className="h-5 w-5 fill-slate-950" />
        <span className="hidden sm:inline">Hablemos por WhatsApp</span>
      </a>
    </div>
  );
}
