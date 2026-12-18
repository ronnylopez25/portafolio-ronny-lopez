import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Play,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Video,
} from 'lucide-react';

// Si tienes el enlace de YouTube/Drive del video de SuperDolar, puedes pegarlo aquí
// o pasarlo en la URL como ?video=https://youtu.be/TU_ID
const DEFAULT_SUPERDOLAR_VIDEO_EMBED = '';

function toEmbedUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  const ytShort = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (ytShort) return `https://www.youtube.com/embed/${ytShort[1]}`;
  const ytWatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}`;
  const ytShorts = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/);
  if (ytShorts) return `https://www.youtube.com/embed/${ytShorts[1]}`;
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch) return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  return trimmed;
}

export function ApkSimulatorSection({ whatsappNumber }: { whatsappNumber: string }) {
  const [activeTab, setActiveTab] = useState<'superdolar' | 'custom'>('superdolar');
  const [usdAmount, setUsdAmount] = useState<string>('25');
  const [rateMode, setRateMode] = useState<'bcv' | 'paralelo' | 'promedio'>('bcv');
  const [businessName, setBusinessName] = useState<string>('Mi Tienda Express');
  const [businessType, setBusinessType] = useState<'catalogo' | 'delivery' | 'servicios'>('catalogo');

  const initialVideoFromQuery = useMemo(() => {
    if (typeof window === 'undefined') return DEFAULT_SUPERDOLAR_VIDEO_EMBED;
    const params = new URLSearchParams(window.location.search);
    return params.get('video') || DEFAULT_SUPERDOLAR_VIDEO_EMBED;
  }, []);

  const [videoUrlInput, setVideoUrlInput] = useState<string>(initialVideoFromQuery);
  const embedUrl = useMemo(() => toEmbedUrl(videoUrlInput), [videoUrlInput]);

  const rates = {
    bcv: 51.85,
    paralelo: 56.4,
    promedio: 54.12,
  };

  const parsedUsd = Math.max(0, Number.parseFloat(usdAmount || '0') || 0);
  const convertedVes = (parsedUsd * rates[rateMode]).toLocaleString('es-VE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const requestCustomApkUrl = useMemo(() => {
    const rubroLabel =
      businessType === 'catalogo'
        ? 'Tienda / Catálogo con pedidos'
        : businessType === 'delivery'
          ? 'Restaurante / Delivery'
          : 'Servicios / Panel de Clientes';
    const msg = `Hola Ronny, probé el simulador de tu portafolio y quiero cotizar una App Android (APK) para "${businessName}" (${rubroLabel}).`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [businessName, businessType, whatsappNumber]);

  return (
    <section id="simulador-apk" className="relative py-20 border-t border-slate-800/80 bg-[#070b17]/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Smartphone className="h-3.5 w-3.5" />
              Laboratorio Android & Conversión Web ➔ APK
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Prueba en vivo{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                SuperDolar APK
              </span>{' '}
              o simula la App de tu Negocio
            </h2>
            <p className="mt-2 max-w-2xl text-slate-400 text-base">
              Desarrollo aplicaciones Android nativas (Kotlin/XML) y empaquetado profesional de sistemas web/PWA a{' '}
              <code className="text-emerald-300">.apk</code> con control de licencias en la nube, icono corporativo y carga ultrarrápida.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-800 bg-slate-900/90 p-1.5 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('superdolar')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                activeTab === 'superdolar'
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Demo SuperDolar APK
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('custom')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                activeTab === 'custom'
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Simular APK de tu Negocio
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Interactive Android Smartphone Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[330px] rounded-[2.6rem] border-[6px] border-slate-800 bg-[#0b1020] p-3 shadow-2xl shadow-cyan-950/50">
              {/* Camera notch */}
              <div className="mx-auto mb-2.5 h-5 w-28 rounded-full bg-slate-900 flex items-center justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-slate-700" />
                <span className="h-1.5 w-10 rounded-full bg-slate-800" />
              </div>

              {activeTab === 'superdolar' ? (
                <div className="rounded-[1.9rem] bg-gradient-to-b from-[#0c1814] via-[#09111c] to-[#070b14] p-4 border border-emerald-500/20 min-h-[470px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
                      <span className="font-mono text-emerald-400 font-semibold">SuperDolar v2.4 APK</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                        <ShieldCheck className="h-3 w-3" /> Licencia Activa
                      </span>
                    </div>

                    <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5 mb-3">
                      <div className="text-xs text-slate-400 mb-1">Monto en Dólares (USD)</div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-emerald-400">$</span>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={usdAmount}
                          onChange={(e) => setUsdAmount(e.target.value)}
                          aria-label="Monto en USD"
                          className="w-full bg-transparent text-2xl font-extrabold text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 mb-3">
                      {(
                        [
                          { id: 'bcv', label: 'BCV', val: rates.bcv },
                          { id: 'promedio', label: 'Promedio', val: rates.promedio },
                          { id: 'paralelo', label: 'Paralelo', val: rates.paralelo },
                        ] as const
                      ).map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setRateMode(r.id)}
                          className={`rounded-xl p-2 text-center border transition cursor-pointer ${
                            rateMode === r.id
                              ? 'border-emerald-400 bg-emerald-500/15 text-white'
                              : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <div className="text-[10px] uppercase font-semibold">{r.label}</div>
                          <div className="text-xs font-mono font-bold mt-0.5">{r.val}</div>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 border border-emerald-400/30 p-4">
                      <div className="flex items-center justify-between text-xs text-emerald-200">
                        <span>Total en Bolívares</span>
                        <RefreshCw className="h-3.5 w-3.5 text-emerald-300" />
                      </div>
                      <div className="mt-1 text-2xl font-extrabold text-white tracking-tight">
                        Bs. {convertedVes}
                      </div>
                      <div className="mt-1.5 text-[11px] text-slate-300">
                        Sincronizado con API REST Render (PHP 8.2 + PostgreSQL)
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/90 text-[11px] text-slate-400 space-y-1">
                    <div className="flex justify-between">
                      <span>Cliente nativo:</span>
                      <span className="text-slate-200 font-medium">Kotlin + XML Layouts</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Validación device_id:</span>
                      <span className="text-emerald-400 font-mono">POST /api_verificar.php</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-[1.9rem] bg-gradient-to-b from-[#0b1528] to-[#070b14] p-4 border border-cyan-500/25 min-h-[470px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-bold text-sm">
                          {businessName.trim().slice(0, 2).toUpperCase() || 'AP'}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white truncate max-w-[155px]">
                            {businessName || 'Tu Negocio'}
                          </div>
                          <div className="text-[10px] text-cyan-300">App Android Oficial (.APK)</div>
                        </div>
                      </div>
                      <Store className="h-4 w-4 text-cyan-400" />
                    </div>

                    <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/20 p-3 mb-3">
                      <div className="text-[11px] font-semibold text-cyan-300">
                        {businessType === 'catalogo' && 'Catálogo Móvil + Carrito WhatsApp'}
                        {businessType === 'delivery' && 'Menú Interactivo + Pedidos Rápidos'}
                        {businessType === 'servicios' && 'Reservas, Tasas y Panel de Clientes'}
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1">
                        Tus clientes abren tu negocio directo desde el icono en su teléfono Android sin buscar enlaces.
                      </p>
                    </div>

                    <div className="space-y-2">
                      {[
                        { name: 'Pedido / Cotización Express', tag: '1 clic' },
                        { name: 'Catálogo sincronizado en tiempo real', tag: 'Cloud' },
                        { name: 'Pagos: Pago Móvil / USDT / PayPal', tag: 'Integrado' },
                      ].map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between rounded-xl bg-slate-900/85 border border-slate-800 px-3 py-2.5"
                        >
                          <span className="text-xs text-slate-200">{item.name}</span>
                          <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-cyan-300">
                            {item.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href={requestCustomApkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-400 transition"
                  >
                    Pedir esta APK por WhatsApp <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {/* Android home bar */}
              <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-slate-700" />
            </div>
          </div>

          {/* Right Column: Video Demo SuperDolar Block OR Customizer Controls */}
          <div className="lg:col-span-7 space-y-6">
            {activeTab === 'superdolar' ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 backdrop-blur">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                      <Video className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        Video Demo & Arquitectura — App Android SuperDolar
                      </h3>
                      <p className="text-xs text-slate-400">
                        Kotlin/XML en Android Studio + Backend de Licencias PHP 8.2 / PostgreSQL en Render
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://github.com/ronnylopez25/SuperDolar"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-400/50 hover:text-white transition"
                  >
                    Ver Backend en GitHub <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {embedUrl ? (
                  <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-800 bg-black">
                    <iframe
                      src={embedUrl}
                      title="Video Demo APK SuperDolar"
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-emerald-500/35 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/25 p-6 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <Play className="h-6 w-6" />
                    </div>
                    <h4 className="text-base font-bold text-white">
                      Bloque Listo para Video Demo de SuperDolar (.APK en Teléfono Real)
                    </h4>
                    <p className="mx-auto mt-1.5 max-w-lg text-xs sm:text-sm text-slate-400">
                      Mientras tanto puedes interactuar con el simulador funcional a la izquierda o pegar un enlace de YouTube / Google Drive abajo para previsualizar el reproductor incrustado al instante:
                    </p>
                    <div className="mt-4 mx-auto flex max-w-md flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={videoUrlInput}
                        onChange={(e) => setVideoUrlInput(e.target.value)}
                        placeholder="Pega enlace de YouTube o Drive del demo APK..."
                        className="flex-1 rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                      />
                      <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                          'Hola Ronny, me gustaría ver el APK de SuperDolar en acción y cotizar una app Android.'
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
                      >
                        Solicitar APK Demo
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      title: 'Control por Dispositivo',
                      desc: 'Vinculación única de device_id y prueba gratuita automática de 3 días.',
                    },
                    {
                      title: 'Panel Admin en Render',
                      desc: 'Activación, renovación o bloqueo de clientes en tiempo real sobre PostgreSQL.',
                    },
                    {
                      title: '100% Nativo y Ligero',
                      desc: 'Interfaz rápida en Kotlin/XML optimizada para cualquier gama Android.',
                    },
                  ].map((feat) => (
                    <div key={feat.title} className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        {feat.title}
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 backdrop-blur">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      Personaliza la Vista Previa de tu futura App Android (APK)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Convierto tu tienda, catálogo, sistema PHP/React o idea en una APK lista para tus clientes
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Nombre de tu Negocio o Proyecto
                    </label>
                    <input
                      type="text"
                      maxLength={32}
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Ej: Comercial Los Andes"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                      Tipo de Aplicación
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {(
                        [
                          { id: 'catalogo', label: 'Tienda / Catálogo' },
                          { id: 'delivery', label: 'Comida / Delivery' },
                          { id: 'servicios', label: 'Finanzas / Servicios' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBusinessType(opt.id)}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                            businessType === opt.id
                              ? 'border-cyan-400 bg-cyan-500/15 text-white'
                              : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/20 p-4 text-xs text-slate-300 space-y-1.5">
                    <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                      <Smartphone className="h-4 w-4" /> ¿Qué incluye la entrega por proyecto?
                    </div>
                    <p>• Archivo instalador <code className="text-cyan-200">.apk</code> firmado y optimizado + código fuente acordado.</p>
                    <p>• Icono adaptable, Splash Screen con tu logo, carga fluida y botones directos a tu WhatsApp o API.</p>
                    <p>• Pago seguro por avance/entrega vía <strong>Binance (USDT)</strong> o <strong>PayPal</strong>.</p>
                  </div>

                  <a
                    href={requestCustomApkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-500/20 hover:brightness-110 transition"
                  >
                    Cotizar la APK de "{businessName || 'mi negocio'}" ahora <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
