import { useMemo, useState } from 'react';
import { Calculator, Check, Clock, MessageCircle, ShieldCheck } from 'lucide-react';

interface ServiceOption {
  id: string;
  title: string;
  subtitle: string;
  delivery: string;
  basePriceLabel: string;
}

const SERVICES: ServiceOption[] = [
  {
    id: 'web-a-apk',
    title: 'Convertir Web o Negocio en App Android (APK)',
    subtitle: 'Empaquetado optimizado o app Kotlin/XML con tu marca, splash screen e integración directa.',
    delivery: '2 a 4 días hábiles',
    basePriceLabel: 'Proyecto Rápido / Económico',
  },
  {
    id: 'sistema-pwa',
    title: 'Sistema Web Administrativo / Tienda / PWA a Medida',
    subtitle: 'Panel de control, inventario, calculadora multimoneda o catálogo con base de datos en la nube.',
    delivery: '5 a 10 días hábiles',
    basePriceLabel: 'Por Hitos de Entrega',
  },
  {
    id: 'fix-optimizacion',
    title: 'Arreglo de Errores, Modernización u Optimización (PHP / JS / React)',
    subtitle: 'Corrección urgente de bugs, mejoras visuales responsive, consultas SQL o despliegue en Vercel/Render.',
    delivery: '24 a 48 horas',
    basePriceLabel: 'Pago por Tarea Resuelta',
  },
];

const EXTRAS = [
  { id: 'panel-admin', label: 'Panel Administrativo con Login y Roles' },
  { id: 'multimoneda', label: 'Calculadora Multimoneda en Vivo (USD / Local / PIX)' },
  { id: 'excel-pdf', label: 'Exportación de Reportes a Excel y PDF' },
  { id: 'ia-gemini', label: 'Asistente Inteligente con IA (Gemini API)' },
  { id: 'licencias', label: 'Control de Licencias / Suscripciones por Dispositivo' },
];

export function ProjectQuoter({ whatsappNumber }: { whatsappNumber: string }) {
  const [selectedService, setSelectedService] = useState<string>('web-a-apk');
  const [selectedExtras, setSelectedExtras] = useState<string[]>(['panel-admin']);
  const [paymentMethod, setPaymentMethod] = useState<'USDT (Binance)' | 'PayPal' | 'A convenir'>('USDT (Binance)');
  const [notes, setNotes] = useState<string>('');

  const currentService = SERVICES.find((s) => s.id === selectedService) || SERVICES[0];

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const whatsappHref = useMemo(() => {
    const extrasNames = EXTRAS.filter((e) => selectedExtras.includes(e.id)).map((e) => e.label);
    const lines = [
      'Hola Ronny, vi tu portafolio y quiero cotizar un proyecto:',
      `• Servicio: ${currentService.title}`,
      extrasNames.length > 0 ? `• Módulos requeridos: ${extrasNames.join(', ')}` : '• Módulos: Base estándar',
      `• Método de pago preferido: ${paymentMethod}`,
      notes.trim() ? `• Detalles: ${notes.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [currentService.title, notes, paymentMethod, selectedExtras, whatsappNumber]);

  return (
    <section id="cotizador" className="py-20 border-t border-slate-800/80 bg-[#050811]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Calculator className="h-3.5 w-3.5" />
            Cotizador Rápido por Producción
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
            Arma tu proyecto en 30 segundos y recibe respuesta inmediata
          </h2>
          <p className="mt-2 text-slate-400">
            Trabajo orientado a resultados concretos: entregas verificables, código limpio y pagos internacionales seguros vía{' '}
            <strong className="text-slate-200">Binance (USDT)</strong> o <strong className="text-slate-200">PayPal</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3">
                1. Selecciona el tipo de solución
              </h3>
              <div className="space-y-3">
                {SERVICES.map((srv) => {
                  const active = srv.id === selectedService;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setSelectedService(srv.id)}
                      className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                        active
                          ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10'
                          : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-bold text-white text-sm sm:text-base">{srv.title}</div>
                          <p className="mt-1 text-xs text-slate-400">{srv.subtitle}</p>
                        </div>
                        <div
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            active ? 'border-cyan-400 bg-cyan-400 text-slate-950' : 'border-slate-600'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3">
                2. Funcionalidades adicionales (opcional)
              </h3>
              <div className="flex flex-wrap gap-2">
                {EXTRAS.map((extra) => {
                  const active = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                        active
                          ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {extra.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  3. Método de pago preferido
                </label>
                <div className="flex gap-2">
                  {(['USDT (Binance)', 'PayPal', 'A convenir'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`flex-1 rounded-xl border px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                        paymentMethod === method
                          ? 'border-cyan-400 bg-cyan-500/15 text-white'
                          : 'border-slate-800 bg-slate-900/60 text-slate-400'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Breve nota de tu idea (opcional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Tengo una tienda en PHP/WooCommerce..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-slate-900 to-[#080d1b] p-6 sm:p-7 shadow-xl shadow-cyan-950/30">
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Resumen de Solicitud
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold text-white">{currentService.title}</h3>

              <div className="mt-5 space-y-3 border-y border-slate-800 py-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-cyan-400" /> Tiempo estimado:
                  </span>
                  <span className="font-bold text-emerald-300">{currentService.delivery}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-cyan-400" /> Modalidad:
                  </span>
                  <span className="font-semibold text-slate-200">{currentService.basePriceLabel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Método seleccionado:</span>
                  <span className="font-mono text-cyan-300 font-semibold">{paymentMethod}</span>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Al pulsar el botón se abrirá nuestro chat directo en WhatsApp con estos datos listos para darte presupuesto exacto hoy mismo, sin compromiso.
              </p>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/25 hover:brightness-110 transition"
              >
                <MessageCircle className="h-5 w-5 fill-slate-950" />
                Enviar Cotización por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
