"use client";

import { useRouter } from "next/navigation";

// ─── Mock data ────────────────────────────────────────────────────────────────

const MATERIAS_PENDIENTES = [
  { id: "MP-041", nombre: "Harina de soja",    fecha: "08/04/2025", prioridad: "alta"  },
  { id: "MP-042", nombre: "Aceite de girasol", fecha: "07/04/2025", prioridad: "media" },
  { id: "MP-043", nombre: "Vitamina E",        fecha: "07/04/2025", prioridad: "baja"  },
];

const LOTES_RECHAZADOS = [
  { id: "LT-019", nombre: "Fosfato dicálcico", motivo: "Humedad fuera de rango", fecha: "06/04/2025" },
  { id: "LT-018", nombre: "Harina de maíz",    motivo: "Contaminación leve",     fecha: "05/04/2025" },
];

const MAQUINAS_NO_OPERATIVAS = [
  { id: "MQ-07", nombre: "Molino MH-07",      estado: "Avería",        desde: "01/04/2025" },
  { id: "MQ-03", nombre: "Peletizadora P-03", estado: "Mantenimiento", desde: "04/04/2025" },
];

const DIETAS_PENDIENTES = [
  { id: "D-001", nombre: "Dieta Engorde Porcino",   errores: 2, prioridad: "alta"  },
  { id: "D-003", nombre: "Dieta Crecimiento Aviar", errores: 1, prioridad: "alta"  },
  { id: "D-005", nombre: "Dieta Gestación Ovina",   errores: 0, prioridad: "media" },
];

const ANALISIS_VETERINARIOS = [
  { id: "AV-021", animal: "ANI-2847", especie: "Porcino", estado: "Pendiente revisión", fecha: "08/04/2025" },
  { id: "AV-020", animal: "ANI-1203", especie: "Bovino",  estado: "En análisis",        fecha: "07/04/2025" },
];

const INCIDENCIAS = [
  { id: "INC-08", tipo: "error",   desc: "Fosfato dicálcico rechazado — humedad 18%",           hora: "09:14" },
  { id: "INC-07", tipo: "warning", desc: "Molino MH-07 fuera de servicio desde el 01/04",       hora: "Ayer"  },
  { id: "INC-06", tipo: "error",   desc: "Dieta D-001 con 2 errores nutricionales sin resolver", hora: "Ayer"  },
  { id: "INC-05", tipo: "info",    desc: "ANI-2847 pendiente de diagnóstico veterinario",        hora: "06/04" },
  { id: "INC-04", tipo: "warning", desc: "Stock de Vitamina E por debajo del mínimo (95 kg)",   hora: "05/04" },
];

// ─── Estilos compartidos ──────────────────────────────────────────────────────

const PRIORITY_STYLE: Record<string, string> = {
  alta:  "bg-red-500/10 text-red-400 border border-red-500/20",
  media: "bg-orange-500/10 text-orange-400 border border-orange-500/20",
  baja:  "bg-neutral-800 text-neutral-400 border border-neutral-700",
};

const INCIDENT_DOT: Record<string, string> = {
  error:   "bg-red-500",
  warning: "bg-orange-400",
  info:    "bg-sky-400",
};

const INCIDENT_LABEL: Record<string, string> = {
  error:   "text-red-400",
  warning: "text-orange-400",
  info:    "text-sky-400",
};

// ─── SectionCard ─────────────────────────────────────────────────────────────

type AccentKey = "yellow" | "red" | "orange" | "blue" | "green";

const ACCENT_BORDER: Record<AccentKey, string> = {
  yellow: "border-[#FFFF00]/20",
  red:    "border-red-500/20",
  orange: "border-orange-500/20",
  blue:   "border-sky-500/20",
  green:  "border-emerald-500/20",
};

const ACCENT_COUNT: Record<AccentKey, string> = {
  yellow: "bg-[#FFFF00]/10 text-[#FFFF00]",
  red:    "bg-red-500/10 text-red-400",
  orange: "bg-orange-500/10 text-orange-400",
  blue:   "bg-sky-500/10 text-sky-400",
  green:  "bg-emerald-500/10 text-emerald-400",
};

function SectionCard({
  title,
  count,
  accent,
  href,
  children,
  onNavigate,
}: {
  title: string;
  count: number;
  accent: AccentKey;
  href: string;
  children: React.ReactNode;
  onNavigate: (href: string) => void;
}) {
  return (
    <div className={`bg-neutral-900 border ${ACCENT_BORDER[accent]} rounded-2xl overflow-hidden`}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
        <h2 className="text-sm font-bold text-white tracking-wide">{title}</h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${ACCENT_COUNT[accent]}`}>
            {count}
          </span>
          <button
            onClick={() => onNavigate(href)}
            className="text-xs text-neutral-500 hover:text-white transition-colors font-medium"
          >
            Ver todo →
          </button>
        </div>
      </div>
      <div className="divide-y divide-neutral-800/60">{children}</div>
    </div>
  );
}

function EmptyRow({ label }: { label: string }) {
  return <div className="px-5 py-4 text-xs text-neutral-600 font-mono">{label}</div>;
}

// ─── Página ───────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter();
  const go = (href: string) => router.push(href);

  const hoy = new Date().toLocaleDateString("es-ES", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const incidenciasHoy = INCIDENCIAS.filter(i => i.hora.includes(":")).length;

  const kpis = [
    { label: "MP pendientes",      value: MATERIAS_PENDIENTES.length,    color: "text-[#FFFF00]" },
    { label: "Lotes rechazados",   value: LOTES_RECHAZADOS.length,        color: "text-red-400"   },
    { label: "Máq. no operativas", value: MAQUINAS_NO_OPERATIVAS.length,  color: "text-orange-400"},
    { label: "Dietas pendientes",  value: DIETAS_PENDIENTES.length,       color: "text-sky-400"   },
    { label: "Análisis vet.",      value: ANALISIS_VETERINARIOS.length,   color: "text-emerald-400"},
    { label: "Incidencias hoy",    value: incidenciasHoy,                 color: "text-red-400"   },
  ];

  return (
    <div className="space-y-6">

      {/* ── Encabezado ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Dashboard</h1>
          <p className="text-xs text-neutral-500 mt-0.5 font-mono capitalize">{hoy}</p>
        </div>
        <button
          onClick={() => go("/laboratory/veterinary-analysis")}
          className="bg-[#FFFF00] hover:bg-[#e6e600] text-black font-bold py-2 px-4 rounded-xl transition-colors text-sm"
        >
          + Nuevo Análisis
        </button>
      </div>

      {/* ── KPI strip ── */}
      <div className="grid grid-cols-6 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3">
            <p className={`text-2xl font-black ${k.color}`}>{k.value}</p>
            <p className="text-[11px] text-neutral-500 mt-0.5 leading-tight">{k.label}</p>
          </div>
        ))}
      </div>

      {/* ── Grid de panels ── */}
      <div className="grid grid-cols-2 gap-4">

        {/* 1 · Materias primas pendientes */}
        <SectionCard title="Materias primas pendientes" count={MATERIAS_PENDIENTES.length}
          accent="yellow" href="/laboratory/dashboard/raw-materials" onNavigate={go}>
          {MATERIAS_PENDIENTES.length === 0 ? <EmptyRow label="Sin materias pendientes" /> :
            MATERIAS_PENDIENTES.map((m) => (
              <div key={m.id} className="flex items-center justify-between px-5 py-3 hover:bg-neutral-800/40 transition-colors">
                <div>
                  <p className="text-sm font-bold text-white">{m.nombre}</p>
                  <p className="text-[11px] font-mono text-neutral-500">{m.id} · {m.fecha}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0 ${PRIORITY_STYLE[m.prioridad]}`}>
                  {m.prioridad}
                </span>
              </div>
            ))
          }
        </SectionCard>

        {/* 2 · Lotes rechazados */}
        <SectionCard title="Lotes rechazados" count={LOTES_RECHAZADOS.length}
          accent="red" href="/laboratory/dashboard/raw-materials" onNavigate={go}>
          {LOTES_RECHAZADOS.length === 0 ? <EmptyRow label="Sin lotes rechazados" /> :
            LOTES_RECHAZADOS.map((l) => (
              <div key={l.id} className="flex items-start justify-between px-5 py-3 hover:bg-neutral-800/40 transition-colors gap-4">
                <div>
                  <p className="text-sm font-bold text-white">{l.nombre}</p>
                  <p className="text-[11px] text-red-400/70 font-mono mt-0.5">{l.motivo}</p>
                  <p className="text-[11px] font-mono text-neutral-600">{l.id} · {l.fecha}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/20 flex-shrink-0 mt-0.5">
                  Rechazado
                </span>
              </div>
            ))
          }
        </SectionCard>

        {/* 3 · Maquinaria no operativa */}
        <SectionCard title="Maquinaria no operativa" count={MAQUINAS_NO_OPERATIVAS.length}
          accent="orange" href="/laboratory/dashboard/machinery" onNavigate={go}>
          {MAQUINAS_NO_OPERATIVAS.length === 0 ? <EmptyRow label="Toda la maquinaria operativa ✓" /> :
            MAQUINAS_NO_OPERATIVAS.map((m) => (
              <div key={m.id} className="flex items-center justify-between px-5 py-3 hover:bg-neutral-800/40 transition-colors">
                <div>
                  <p className="text-sm font-bold text-white">{m.nombre}</p>
                  <p className="text-[11px] font-mono text-neutral-500">{m.id} · Desde {m.desde}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0 ${
                  m.estado === "Avería"
                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                    : "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                }`}>
                  {m.estado}
                </span>
              </div>
            ))
          }
        </SectionCard>

        {/* 4 · Dietas pendientes */}
        <SectionCard title="Dietas pendientes de validar" count={DIETAS_PENDIENTES.length}
          accent="blue" href="/laboratory/diet-validations" onNavigate={go}>
          {DIETAS_PENDIENTES.length === 0 ? <EmptyRow label="Sin dietas pendientes" /> :
            DIETAS_PENDIENTES.map((d) => (
              <div key={d.id} className="flex items-center justify-between px-5 py-3 hover:bg-neutral-800/40 transition-colors">
                <div>
                  <p className="text-sm font-bold text-white">{d.nombre}</p>
                  <p className="text-[11px] font-mono text-neutral-500">{d.id}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {d.errores > 0 && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                      {d.errores} error{d.errores > 1 ? "es" : ""}
                    </span>
                  )}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${PRIORITY_STYLE[d.prioridad]}`}>
                    {d.prioridad}
                  </span>
                </div>
              </div>
            ))
          }
        </SectionCard>

        {/* 5 · Análisis veterinarios */}
        <SectionCard title="Análisis veterinarios pendientes" count={ANALISIS_VETERINARIOS.length}
          accent="green" href="/laboratory/veterinary-analysis" onNavigate={go}>
          {ANALISIS_VETERINARIOS.length === 0 ? <EmptyRow label="Sin análisis pendientes" /> :
            ANALISIS_VETERINARIOS.map((a) => (
              <div key={a.id} className="flex items-center justify-between px-5 py-3 hover:bg-neutral-800/40 transition-colors">
                <div>
                  <p className="text-sm font-bold text-white">
                    {a.animal}
                    <span className="ml-2 text-[11px] font-normal text-neutral-500">— {a.especie}</span>
                  </p>
                  <p className="text-[11px] font-mono text-neutral-500">{a.id} · {a.fecha}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                  {a.estado}
                </span>
              </div>
            ))
          }
        </SectionCard>

        {/* 6 · Últimas incidencias */}
        <SectionCard title="Últimas incidencias" count={INCIDENCIAS.length}
          accent="red" href="/laboratory/dashboard" onNavigate={go}>
          {INCIDENCIAS.map((inc) => (
            <div key={inc.id} className="flex items-start gap-3 px-5 py-3 hover:bg-neutral-800/40 transition-colors">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${INCIDENT_DOT[inc.tipo]}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-neutral-300 leading-snug">{inc.desc}</p>
                <p className="text-[11px] font-mono text-neutral-600 mt-0.5">{inc.id} · {inc.hora}</p>
              </div>
              <span className={`text-[10px] font-bold flex-shrink-0 mt-0.5 uppercase tracking-wider ${INCIDENT_LABEL[inc.tipo]}`}>
                {inc.tipo}
              </span>
            </div>
          ))}
        </SectionCard>

      </div>
    </div>
  );
}