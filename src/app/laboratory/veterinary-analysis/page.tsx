"use client";
import React, { useState } from "react";

// ─── Base de Datos Mock ──────────────────────────────────────────
const dbPacientes = [
  { id: "PAC-01", nombre: "Kira", raza: "Golden Retriever", propietario: "Carlos Martínez" },
  { id: "PAC-02", nombre: "Thor", raza: "Bulldog Francés", propietario: "Ana Gómez" },
];

export default function AnalisisVeterinarioPage() {
  const [pacientes] = useState(dbPacientes);
  const [selectedPaciente, setSelectedPaciente] = useState(dbPacientes[0]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      
      {/* Cabecera de Página */}
      <div className="bg-black border-b border-neutral-800 p-6 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Análisis Veterinario</h1>
        <button className="bg-neutral-900 border border-neutral-700 text-white font-bold py-2 px-4 rounded-xl text-sm hover:bg-neutral-800 transition">
          + Nuevo Expediente
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Columna 1: Expedientes */}
        <aside className="w-80 bg-black border-r border-neutral-800 p-6 overflow-y-auto">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">1. Expedientes Activos</h2>
          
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
                  selectedPaciente?.id === paciente.id ? "border-[#FFFF00]/50 bg-neutral-900" : "border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <h3 className="font-bold text-white text-sm">{paciente.nombre} <span className="text-neutral-500 font-normal">({paciente.raza})</span></h3>
                <p className="text-[10px] text-neutral-500 mt-1">Propietario: {paciente.propietario}</p>
              </div>
            ))}
          </div>
        </aside>

        {/* Columna 2: Historial Clínico */}
        <section className="flex-1 bg-neutral-950 p-6 overflow-y-auto border-r border-neutral-800">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">2. Historial Clínico: {selectedPaciente?.nombre.toUpperCase()}</h2>
          
          <div className="space-y-4">
            <div className="bg-black border border-neutral-800 rounded-xl p-5">
              <h4 className="text-sm font-bold text-white mb-2">Control de Peso</h4>
              <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                Valores renales ligeramente elevados. Necesidad de reducir carga de fósforo en dieta.
              </p>
              <button className="text-xs text-sky-400 font-bold hover:underline">Ver documento PDF</button>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
              <h4 className="text-sm font-bold text-white mb-2">Control de Peso</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Peso actual: 32kg. Objetivo: 29kg. Se requiere dieta hipocalórica.
              </p>
            </div>
          </div>
        </section>

        {/* Columna 3: Dictamen */}
        <aside className="w-[400px] bg-black p-6 overflow-y-auto flex flex-col">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4">3. Dictamen de Laboratorio</h2>
          
          <div className="flex-1 space-y-6">
            <div>
              <label className="block text-[10px] text-neutral-500 uppercase font-bold mb-2">Recomendación Nutricional</label>
              <textarea 
                className="w-full h-32 bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm text-white placeholder-neutral-600 focus:border-[#FFFF00] outline-none resize-none"
                placeholder="Escribir informe técnico para el cliente..."
              ></textarea>
            </div>

            <div>
              <label className="block text-[10px] text-neutral-500 uppercase font-bold mb-2">Dieta Asignada (Ref)</label>
              <select className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm text-white outline-none focus:border-[#FFFF00]">
                <option>Seleccionar fórmula base...</option>
                <option>D-8472-A (Fórmula Adulto Pato)</option>
                <option>D-8473-B (Cachorro Salmón CORE)</option>
              </select>
            </div>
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