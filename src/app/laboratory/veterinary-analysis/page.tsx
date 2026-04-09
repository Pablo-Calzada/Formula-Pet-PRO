"use client";
import React, { useState } from "react";

// ─── Mock data ────────────────────────────────────────────────────────────────

const dbPacientes = [
  {
    id: "PAC-01",
    nombre: "Kira",
    raza: "Golden Retriever",
    propietario: "Carlos Martínez",
    especie: "Canino",
    edad: "7 años",
    peso: "32 kg",
    patologias: [
      {
        id: "PAT-001",
        nombre: "Insuficiencia Renal Crónica",
        tipo: "crónica",
        fechaDiag: "12/01/2024",
        grado: "Estadio II",
        notas: "Valores de creatinina en 2.1 mg/dL. Seguimiento trimestral. Restricción de fósforo en dieta.",
        activa: true,
      },
      {
        id: "PAT-002",
        nombre: "Displasia de Cadera",
        tipo: "crónica",
        fechaDiag: "03/06/2022",
        grado: "Grado moderado",
        notas: "Controlada con antiinflamatorios. Evitar ejercicio de alto impacto.",
        activa: true,
      },
      {
        id: "PAT-003",
        nombre: "Otitis Externa",
        tipo: "aguda",
        fechaDiag: "20/11/2023",
        grado: "Leve",
        notas: "Resuelta con tratamiento tópico. Sin recidiva en últimos 6 meses.",
        activa: false,
      },
    ],
  },
  {
    id: "PAC-02",
    nombre: "Thor",
    raza: "Bulldog Francés",
    propietario: "Ana Gómez",
    especie: "Canino",
    edad: "3 años",
    peso: "12 kg",
    patologias: [
      {
        id: "PAT-004",
        nombre: "Síndrome Braquicefálico",
        tipo: "crónica",
        fechaDiag: "15/03/2022",
        grado: "Grado I",
        notas: "Estenosectomía realizada en 2022. Monitorizar en ambiente cálido.",
        activa: true,
      },
      {
        id: "PAT-005",
        nombre: "Alergia Alimentaria",
        tipo: "crónica",
        fechaDiag: "08/09/2023",
        grado: "Moderada",
        notas: "Sensibilidad confirmada a pollo y trigo. Dieta hipoalergénica obligatoria.",
        activa: true,
      },
    ],
  },
];

// ─── Tipos ────────────────────────────────────────────────────────────────────

type Patologia = {
  id: string;
  nombre: string;
  tipo: string;
  fechaDiag: string;
  grado: string;
  notas: string;
  activa: boolean;
};

type Paciente = (typeof dbPacientes)[number];

// ─── Sub-componente: tarjeta de patología ─────────────────────────────────────

function PatologiaCard({ pat }: { pat: Patologia }) {
  const [expanded, setExpanded] = useState(false);

  const tipoStyle =
    pat.tipo === "crónica"
      ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
      : "bg-sky-500/10 text-sky-400 border border-sky-500/20";

  return (
    <div
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        pat.activa
          ? "bg-neutral-900 border-neutral-800"
          : "bg-neutral-950 border-neutral-800/50 opacity-60"
      }`}
    >
      {/* Cabecera de la patología */}
      <button
        onClick={() => setExpanded((p) => !p)}
        className="w-full flex items-center justify-between px-4 py-3 text-left group"
      >
        <div className="flex items-center gap-3 min-w-0">
          {/* Indicador activa/resuelta */}
          <div
            className={`w-2 h-2 rounded-full flex-shrink-0 ${
              pat.activa ? "bg-red-500" : "bg-neutral-600"
            }`}
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">{pat.nombre}</p>
            <p className="text-[10px] font-mono text-neutral-500 mt-0.5">
              {pat.id} · Diag. {pat.fechaDiag}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 ml-3">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${tipoStyle}`}>
            {pat.tipo}
          </span>
          {!pat.activa && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-500 uppercase tracking-wider">
              Resuelta
            </span>
          )}
          <svg
            width="12" height="12" viewBox="0 0 12 12" fill="none"
            className={`text-neutral-500 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          >
            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </button>

      {/* Detalle expandible */}
      {expanded && (
        <div className="px-4 pb-4 space-y-2 border-t border-neutral-800/60 pt-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Grado</span>
            <span className="text-xs font-bold text-white">{pat.grado}</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">{pat.notas}</p>
        </div>
      )}
    </div>
  );
}

// ─── Página principal ─────────────────────────────────────────────────────────

export default function AnalisisVeterinarioPage() {
  const [pacientes] = useState(dbPacientes);
  const [selectedPaciente, setSelectedPaciente] = useState<Paciente>(dbPacientes[0]);
  const [soloActivas, setSoloActivas] = useState(false);

  const patologiasFiltradas = selectedPaciente.patologias.filter((p) =>
    soloActivas ? p.activa : true
  );
  const nActivas = selectedPaciente.patologias.filter((p) => p.activa).length;

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">

      {/* Cabecera */}
      <div className="bg-black border-b border-neutral-800 p-6 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Análisis Veterinario</h1>
        <button className="bg-neutral-900 border border-neutral-700 text-white font-bold py-2 px-4 rounded-xl text-sm hover:bg-neutral-800 transition">
          + Nuevo Expediente
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">

        {/* ── Columna 1: Expedientes ── */}
        <aside className="w-80 bg-black border-r border-neutral-800 p-6 overflow-y-auto">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">
            1. Expedientes Activos
          </h2>

          <input
            type="text"
            placeholder="Buscar paciente..."
            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2 text-sm text-white mb-6 outline-none focus:border-[#FFFF00]"
          />

          <div className="space-y-3">
            {pacientes.map((paciente) => (
              <div
                key={paciente.id}
                onClick={() => setSelectedPaciente(paciente)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedPaciente?.id === paciente.id
                    ? "border-[#FFFF00]/50 bg-neutral-900"
                    : "border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <h3 className="font-bold text-white text-sm">
                  {paciente.nombre}{" "}
                  <span className="text-neutral-500 font-normal">({paciente.raza})</span>
                </h3>
                <p className="text-[10px] text-neutral-500 mt-1">
                  Propietario: {paciente.propietario}
                </p>
                {/* Mini indicador de patologías activas */}
                {paciente.patologias.filter((p) => p.activa).length > 0 && (
                  <div className="mt-2 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span className="text-[10px] text-red-400 font-mono">
                      {paciente.patologias.filter((p) => p.activa).length} patología
                      {paciente.patologias.filter((p) => p.activa).length > 1 ? "s activas" : " activa"}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        {/* ── Columna 2: Historial Clínico ── */}
        <section className="flex-1 bg-neutral-950 p-6 overflow-y-auto border-r border-neutral-800 space-y-6">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">
            2. Historial Clínico: {selectedPaciente?.nombre.toUpperCase()}
          </h2>

          {/* Ficha rápida del paciente */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Especie", value: selectedPaciente.especie },
              { label: "Edad",    value: selectedPaciente.edad    },
              { label: "Peso",    value: selectedPaciente.peso    },
            ].map(({ label, value }) => (
              <div key={label} className="bg-black border border-neutral-800 rounded-xl px-4 py-3">
                <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">{label}</p>
                <p className="text-sm font-bold text-white mt-0.5">{value}</p>
              </div>
            ))}
          </div>

          {/* Historial de consultas */}
          <div>
            <h3 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
              Consultas recientes
            </h3>
            <div className="space-y-3">
              <div className="bg-black border border-neutral-800 rounded-xl p-5">
                <h4 className="text-sm font-bold text-white mb-2">Análisis de sangre</h4>
                <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                  Valores renales ligeramente elevados. Necesidad de reducir carga de fósforo en dieta.
                </p>
                <button className="text-xs text-sky-400 font-bold hover:underline">
                  Ver documento PDF
                </button>
              </div>
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
                <h4 className="text-sm font-bold text-white mb-2">Control de Peso</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Peso actual: {selectedPaciente.peso}. Objetivo: 29 kg. Se requiere dieta hipocalórica.
                </p>
              </div>
            </div>
          </div>

          {/* ── PATOLOGÍAS ── */}
          <div>
            {/* Cabecera sección */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                  Patologías registradas
                </h3>
                {nActivas > 0 && (
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                    {nActivas} activa{nActivas > 1 ? "s" : ""}
                  </span>
                )}
              </div>

              {/* Toggle solo activas */}
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <div
                  onClick={() => setSoloActivas((p) => !p)}
                  className={`w-8 h-4 rounded-full transition-colors duration-200 relative ${
                    soloActivas ? "bg-[#FFFF00]" : "bg-neutral-700"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-3 h-3 rounded-full bg-black transition-transform duration-200 ${
                      soloActivas ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </div>
                <span className="text-[10px] text-neutral-500 font-mono">Solo activas</span>
              </label>
            </div>

            {/* Lista de patologías */}
            {patologiasFiltradas.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 border border-dashed border-neutral-800 rounded-xl">
                <p className="text-neutral-600 text-sm">Sin patologías activas registradas</p>
              </div>
            ) : (
              <div className="space-y-2">
                {patologiasFiltradas.map((pat) => (
                  <PatologiaCard key={pat.id} pat={pat} />
                ))}
              </div>
            )}

            {/* Botón añadir */}
            <button className="mt-3 w-full border border-dashed border-neutral-700 hover:border-neutral-500 text-neutral-500 hover:text-white text-xs font-bold py-2.5 rounded-xl transition-colors">
              + Registrar nueva patología
            </button>
          </div>
        </section>

        {/* ── Columna 3: Dictamen ── */}
        <aside className="w-[400px] bg-black p-6 overflow-y-auto flex flex-col">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">
            3. Dictamen de Laboratorio
          </h2>

          <div className="flex-1 space-y-6">
            <div>
              <label className="block text-[10px] text-neutral-500 uppercase font-bold mb-2">
                Recomendación Nutricional
              </label>
              <textarea
                className="w-full h-32 bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm text-white placeholder-neutral-600 focus:border-[#FFFF00] outline-none resize-none"
                placeholder="Escribir informe técnico para el cliente..."
              />
            </div>

            <div>
              <label className="block text-[10px] text-neutral-500 uppercase font-bold mb-2">
                Dieta Asignada (Ref)
              </label>
              <select className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm text-white outline-none focus:border-[#FFFF00]">
                <option>Seleccionar fórmula base...</option>
                <option>D-8472-A (Fórmula Adulto Pato)</option>
                <option>D-8473-B (Cachorro Salmón CORE)</option>
              </select>
            </div>

            {/* Resumen de patologías activas — contexto para el dictamen */}
            {nActivas > 0 && (
              <div>
                <label className="block text-[10px] text-neutral-500 uppercase font-bold mb-2">
                  Consideraciones clínicas
                </label>
                <div className="bg-neutral-900 border border-orange-500/20 rounded-xl p-3 space-y-2">
                  {selectedPaciente.patologias
                    .filter((p) => p.activa)
                    .map((p) => (
                      <div key={p.id} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0 mt-1.5" />
                        <div>
                          <p className="text-xs font-bold text-white">{p.nombre}</p>
                          <p className="text-[10px] text-neutral-500">{p.grado}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button className="w-full bg-[#FFFF00] text-black font-bold py-3.5 rounded-xl hover:bg-yellow-400 transition">
              Generar Informe y Validar
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}