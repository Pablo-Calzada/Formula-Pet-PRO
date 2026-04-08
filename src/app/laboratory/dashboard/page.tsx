"use client";

import { useRouter } from "next/navigation";
import Link from 'next/link';
import React from 'react';

// --- DATOS MOCK ---
const MATERIAS_PENDIENTES = [
  { id: "MP-041", nombre: "Harina de soja",    fecha: "08/04/2026", prioridad: "alta"  },
  { id: "MP-042", nombre: "Aceite de girasol", fecha: "07/04/2026", prioridad: "media" },
];

const INCIDENCIAS = [
  { id: "INC-08", tipo: "error",   desc: "Fosfato dicálcico rechazado — humedad 18%",           hora: "09:14" },
  { id: "INC-07", tipo: "warning", desc: "Molino MH-07 fuera de servicio desde el 01/04",       hora: "Ayer"  },
];

const PRIORITY_STYLE: Record<string, string> = {
  alta:  "bg-red-500/10 text-red-400 border border-red-500/20",
  media: "bg-orange-500/10 text-orange-400 border border-orange-500/20",
  baja:  "bg-neutral-800 text-neutral-400 border border-neutral-700",
};

// --- COMPONENTES ---
function SectionCard({ title, count, accent, href, onNavigate, children }: any) {
  const colors: any = {
    yellow: "border-[#FFFF00]/20 bg-[#FFFF00]/10 text-[#FFFF00]",
    red:    "border-red-500/20 bg-red-500/10 text-red-400",
  };
  return (
    <div className={`bg-neutral-900 border rounded-2xl overflow-hidden ${colors[accent].split(' ')[0]}`}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">{title}</h2>
        <span className={`text-xs font-black px-2 py-0.5 rounded-full ${colors[accent].split(' ').slice(1).join(' ')}`}>
          {count}
        </span>
      </div>
      <div className="divide-y divide-neutral-800/60">{children}</div>
    </div>
  );
}

// --- PÁGINA ---
export default function DashboardPage() {
  const router = useRouter();
  const go = (path: string) => router.push(path);
  const hoy = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Dashboard Principal</h1>
          <p className="text-xs text-neutral-500 mt-1 font-mono uppercase tracking-widest">{hoy}</p>
        </div>
        <button onClick={() => go("/laboratory/veterinary-analysis")} className="bg-[#FFFF00] text-black font-bold py-2 px-5 rounded-xl text-sm hover:scale-105 transition-transform shadow-lg shadow-yellow-500/10">
          + Nuevo Análisis
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "MP Pendientes", val: 3, col: "text-[#FFFF00]" },
          { label: "Alertas Hoy", val: 2, col: "text-red-500" },
          { label: "Máq. Averiada", val: 1, col: "text-orange-400" },
          { label: "Casos Vet", val: 2, col: "text-emerald-400" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <p className={`text-2xl font-black ${kpi.col}`}>{kpi.val}</p>
            <p className="text-[10px] text-neutral-500 uppercase font-bold mt-1 leading-tight">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Accesos Rápidos (Tu cuadrícula) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { name: "Materia Prima", href: "/laboratory/raw-materials", icon: "🌾" },
          { name: "Maquinaria", href: "/laboratory/machinery", icon: "⚙️" },
          { name: "Validación Dietas", href: "/laboratory/diet-validations", icon: "✅" },
          { name: "Análisis Vet.", href: "/laboratory/veterinary-analysis", icon: "🔬" },
        ].map((btn) => (
          <Link key={btn.name} href={btn.href} className="group p-4 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-600 transition-all hover:-translate-y-1">
            <span className="text-2xl block mb-2 grayscale group-hover:grayscale-0 transition-all">{btn.icon}</span>
            <span className="text-sm font-bold text-white group-hover:text-[#FFFF00] transition-colors">{btn.name}</span>
          </Link>
        ))}
      </div>

      {/* Paneles Detallados */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SectionCard title="Materias pendientes" count={MATERIAS_PENDIENTES.length} accent="yellow" href="/laboratory/raw-materials" onNavigate={go}>
          {MATERIAS_PENDIENTES.map(m => (
            <div key={m.id} className="flex justify-between items-center px-5 py-3 hover:bg-neutral-800/30 transition-colors">
              <div><p className="text-sm font-bold text-white">{m.nombre}</p><p className="text-[10px] text-neutral-500 font-mono">{m.id}</p></div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${PRIORITY_STYLE[m.prioridad]}`}>{m.prioridad}</span>
            </div>
          ))}
        </SectionCard>

        <SectionCard title="Últimas incidencias" count={INCIDENCIAS.length} accent="red" href="/laboratory/dashboard" onNavigate={go}>
          {INCIDENCIAS.map(inc => (
            <div key={inc.id} className="flex items-start gap-3 px-5 py-3 hover:bg-neutral-800/30 transition-colors">
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-red-500`} />
              <div className="flex-1 min-w-0"><p className="text-xs text-neutral-300 leading-snug">{inc.desc}</p><p className="text-[10px] text-neutral-600 font-mono mt-0.5">{inc.hora}</p></div>
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  );
}