"use client";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import React from 'react';

const MATERIAS_PENDIENTES = [
  { id: "MP-041", nombre: "Harina de soja",    fecha: "08/04/2026", prioridad: "alta"  },
  { id: "MP-042", nombre: "Aceite de girasol", fecha: "07/04/2026", prioridad: "media" },
];
const LOTES_RECHAZADOS = [
  { id: "LT-019", nombre: "Fosfato dicálcico", motivo: "Humedad fuera de rango", fecha: "06/04/2026" },
];
const MAQUINAS_NO_OPERATIVAS = [
  { id: "MQ-07", nombre: "Molino MH-07", estado: "Avería", desde: "01/04/2026" },
];
const DIETAS_PENDIENTES = [
  { id: "D-001", nombre: "Dieta Engorde Porcino", errores: 2, prioridad: "alta"  },
];
const ANALISIS_VETERINARIOS = [
  { id: "AV-021", animal: "ANI-2847", especie: "Porcino", estado: "Pendiente revisión", fecha: "08/04/2026" },
];
const INCIDENCIAS = [
  { id: "INC-08", tipo: "error", desc: "Fosfato dicálcico rechazado — humedad 18%", hora: "09:14" },
];

const PRIORITY_STYLE: Record<string, string> = {
  alta:  "bg-red-500/10 text-red-400 border border-red-500/20",
  media: "bg-orange-500/10 text-orange-400 border border-orange-500/20",
  baja:  "bg-neutral-800 text-neutral-400 border border-neutral-700",
};

const ACCENT_CLASSES: Record<string, { border: string; count: string }> = {
  yellow: { border: "border-[#FFFF00]/20", count: "bg-[#FFFF00]/10 text-[#FFFF00]" },
  red:    { border: "border-red-500/20",    count: "bg-red-500/10 text-red-400" },
  orange: { border: "border-orange-500/20", count: "bg-orange-500/10 text-orange-400" },
  blue:   { border: "border-sky-500/20",   count: "bg-sky-500/10 text-sky-400" },
  green:  { border: "border-emerald-500/20", count: "bg-emerald-500/10 text-emerald-400" },
};

function SectionCard({ title, count, accent, href, onNavigate, children }: any) {
  return (
    <div className={`bg-neutral-900 border ${ACCENT_CLASSES[accent].border} rounded-2xl overflow-hidden`}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-800">
        <h2 className="text-sm font-bold text-white uppercase">{title}</h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-black px-2.5 py-0.5 rounded-full ${ACCENT_CLASSES[accent].count}`}>{count}</span>
          <button onClick={() => onNavigate(href)} className="text-xs text-neutral-500 hover:text-white">Ver todo →</button>
        </div>
      </div>
      <div className="divide-y divide-neutral-800/60">{children}</div>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const go = (path: string) => router.push(path);
  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Dashboard Principal</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "MP Pendientes", val: 2, col: "text-[#FFFF00]" },
          { label: "Lotes Rechazados", val: 1, col: "text-red-400" },
          { label: "Máq. Averiada", val: 1, col: "text-orange-400" },
          { label: "Dietas Validar", val: 1, col: "text-sky-400" },
          { label: "Casos Vet", val: 1, col: "text-emerald-400" },
          { label: "Alertas Hoy", val: 1, col: "text-red-500" },
        ].map((k) => (
          <div key={k.label} className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
            <p className={`text-2xl font-black ${k.col}`}>{k.val}</p>
            <p className="text-[10px] text-neutral-500 uppercase font-bold mt-1 leading-tight">{k.label}</p>
          </div>
        ))}
      </div>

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

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SectionCard title="Materias pendientes" count={2} accent="yellow" href="/laboratory/raw-materials" onNavigate={go}>
          {MATERIAS_PENDIENTES.map(m => (
            <div key={m.id} className="flex justify-between items-center px-5 py-3"><p className="text-sm font-bold text-white">{m.nombre}</p></div>
          ))}
        </SectionCard>
        <SectionCard title="Lotes Rechazados" count={1} accent="red" href="/laboratory/raw-materials" onNavigate={go}>
          {LOTES_RECHAZADOS.map(l => (
            <div key={l.id} className="flex justify-between items-center px-5 py-3"><p className="text-sm font-bold text-white">{l.nombre}</p></div>
          ))}
        </SectionCard>
      </div>
    </div>
  );
}