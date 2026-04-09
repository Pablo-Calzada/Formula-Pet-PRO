"use client";
import React, { useState } from "react";

// ─── Base de Datos Técnica: Maquinaria ─────────────────────────────────
const dbMaquinaria = [
  { 
    id: "MQ-001", nombre: "Molino Harinero Industrial", tipo: "Molienda", estado: "Operativo",
    specs: { potencia: 55.0, capacidad: 2500, eficiencia: 98.5, horasUso: 1450, tempMotor: 65, ultimaRevision: "15/03/2026", proximaRevision: "15/09/2026" }
  },
  { 
    id: "MQ-002", nombre: "Extrusora de Pellets", tipo: "Extrusión", estado: "En Mantenimiento",
    specs: { potencia: 120.0, capacidad: 1800, eficiencia: 85.0, horasUso: 3200, tempMotor: 45, ultimaRevision: "08/04/2026", proximaRevision: "10/04/2026" }
  },
  { 
    id: "MQ-003", nombre: "Secador Rotativo", tipo: "Secado térmico", estado: "Avería",
    specs: { potencia: 85.0, capacidad: 2000, eficiencia: 0.0, horasUso: 4100, tempMotor: 110, ultimaRevision: "10/01/2026", proximaRevision: "Urgente" }
  },
  { 
    id: "MQ-004", nombre: "Mezcladora de Paletas", tipo: "Mezclado", estado: "Operativo",
    specs: { potencia: 30.0, capacidad: 1000, eficiencia: 99.0, horasUso: 850, tempMotor: 55, ultimaRevision: "20/02/2026", proximaRevision: "20/08/2026" }
  }
];

// ─── Componente Celda de Dato ─────────────────────────────────
const DataCell = ({ label, value, unit, alert = false }: { label: string, value: string | number, unit: string, alert?: boolean }) => (
  <div className="flex justify-between items-center py-1.5 border-b border-neutral-800/50 last:border-0">
    <span className="text-xs text-neutral-400">{label}</span>
    <span className={`text-sm font-mono ${alert ? 'text-red-400 font-bold' : 'text-[#FFFF00]'}`}>
      {value} <span className={`text-[10px] ${alert ? 'text-red-500/70' : 'text-neutral-500'}`}>{unit}</span>
    </span>
  </div>
);

export default function MaquinariaPage() {
  const [equipos, setEquipos] = useState(dbMaquinaria);
  const [selectedEquipo, setSelectedEquipo] = useState(dbMaquinaria[0]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar Filtros */}
        <aside className="w-64 bg-black border-r border-neutral-800 p-4 overflow-y-auto">
          <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Filtros</h2>
          <div className="space-y-4">
            <input type="text" placeholder="Buscar equipo..." className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white placeholder:text-neutral-600 focus:border-[#FFFF00] outline-none" />
            <select className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white outline-none">
              <option>Todos los estados</option>
              <option>Operativo</option>
              <option>En Mantenimiento</option>
              <option>Avería</option>
            </select>
          </div>
        </aside>

        {/* Listado Central */}
        <section className="flex-1 bg-neutral-900 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Parque de Maquinaria</h1>
            <button className="bg-[#FFFF00] text-black font-bold py-2 px-4 rounded-xl text-sm hover:scale-105 transition-transform">
              + Añadir Equipo
            </button>
          </div>

          <div className="space-y-3">
            {equipos.map((equipo) => (
              <div key={equipo.id} onClick={() => setSelectedEquipo(equipo)} className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedEquipo?.id === equipo.id ? "border-[#FFFF00] bg-neutral-800" : "border-neutral-800 bg-black hover:border-neutral-600"}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white">{equipo.nombre}</h3>
                    <p className="text-xs text-neutral-500 font-mono mt-1">{equipo.id} · {equipo.tipo}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    equipo.estado === 'Operativo' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    equipo.estado === 'Avería' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                    'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                  }`}>{equipo.estado}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Panel Derecho: Ficha Técnica */}
        <aside className="w-[600px] bg-black border-l border-neutral-800 p-6 overflow-y-auto custom-scrollbar">
          {selectedEquipo && (
            <div className="space-y-6 pb-8">
              
              <div className="pb-4 border-b border-neutral-800">
                <h2 className="text-xl font-black text-white mb-1">{selectedEquipo.nombre}</h2>
                <div className="flex items-center gap-4 text-sm font-mono text-neutral-500">
                  <span>REF: {selectedEquipo.id}</span>
                  <span className={`px-2 py-0.5 rounded ${
                    selectedEquipo.estado === 'Operativo' ? 'bg-emerald-500/20 text-emerald-400' : 
                    selectedEquipo.estado === 'Avería' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                  }`}>
                    STATUS: {selectedEquipo.estado.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                
                {/* RENDIMIENTO */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Rendimiento Actual</h3>
                  <DataCell label="Eficiencia (OEE)" value={selectedEquipo.specs.eficiencia} unit="%" alert={selectedEquipo.specs.eficiencia < 90} />
                  <DataCell label="Capacidad Prod." value={selectedEquipo.specs.capacidad} unit="kg/h" />
                  <DataCell label="Temp. Motor" value={selectedEquipo.specs.tempMotor} unit="°C" alert={selectedEquipo.specs.tempMotor > 85} />
                </div>

                {/* ESPECIFICACIONES */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Especificaciones</h3>
                  <DataCell label="Potencia Nominal" value={selectedEquipo.specs.potencia} unit="kW" />
                  <DataCell label="Tensión" value="400" unit="V (Trifásico)" />
                  <DataCell label="Horas de Uso" value={selectedEquipo.specs.horasUso} unit="h" />
                </div>

                {/* MANTENIMIENTO */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 col-span-2">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Plan de Mantenimiento</h3>
                  <div className="grid grid-cols-2 gap-x-6">
                    <div>
                      <DataCell label="Última Revisión" value={selectedEquipo.specs.ultimaRevision} unit="" />
                      <DataCell label="Próxima Revisión" value={selectedEquipo.specs.proximaRevision} unit="" alert={selectedEquipo.estado === 'Avería'} />
                    </div>
                    <div>
                      <DataCell label="Estado de Filtros" value={selectedEquipo.estado === 'Operativo' ? 'Óptimo' : 'Requiere Cambio'} unit="" alert={selectedEquipo.estado !== 'Operativo'} />
                      <DataCell label="Lubricación" value="Revisado" unit="" />
                    </div>
                  </div>
                </div>

              </div>

              {/* Botones de acción dinámica */}
              <div className="pt-4 flex gap-2">
                <button className="flex-1 bg-neutral-800 text-white font-bold py-3 rounded-xl border border-neutral-700 hover:bg-neutral-700 transition">
                  Ver Manual Técnico
                </button>
                {selectedEquipo.estado === 'Operativo' ? (
                  <button className="flex-1 bg-red-500/10 text-red-500 border border-red-500/50 font-bold py-3 rounded-xl hover:bg-red-500 hover:text-white transition">
                    Parada de Emergencia
                  </button>
                ) : (
                  <button className="flex-1 bg-[#FFFF00] text-black font-bold py-3 rounded-xl hover:bg-yellow-400 transition">
                    Registrar Mantenimiento
                  </button>
                )}
              </div>

            </div>
          )}
        </aside>

      </div>
    </div>
  );
}