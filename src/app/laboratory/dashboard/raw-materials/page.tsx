"use client";
import React, { useState } from "react";
// import Header from "../../../../components/shared/Header"; // Lo dejo comentado por si lo usáis después

// ─── Tipos Clínicos ───────────────────────────────────────────────
interface PerfilNutricional {
  macros: { kcal: number; protein: number; fat: number; moisture: number; ash: number; fiber: number };
  aminoacidos: { lys: number; leu: number; arg: number; val: number; thr: number; iso: number; phe: number; met: number; his: number; trp: number; tau: number };
  minerales: { ca: number; p: number; fe: number; zn: number; k: number; na: number; mg: number; cu: number };
  vitaminas: { a: number; d3: number; e: number; b3: number; b12: number; b6: number; b1: number; b2: number; b5: number; b9: number; colina: number };
  acidosGrasos: { o6: number; o3: number; pufa: number; mufa: number; sfa: number };
}

interface MateriaPrima {
  id: string;
  nombre: string;
  tipo: string;
  cantidad: number;
  estado: "Pendiente" | "Aprobado" | "Rechazado";
  perfil: PerfilNutricional;
}

// ─── Base de Datos Clínica (CORE) ─────────────────────────────────
const dbMaterias: MateriaPrima[] = [
  { 
    id: "MP-001", nombre: "Carcasa de Pollo", tipo: "Carnes con hueso", cantidad: 1200, estado: "Aprobado",
    perfil: {
      macros: { kcal: 215.0, protein: 14.5, fat: 15.2, moisture: 63.8, ash: 5.5, fiber: 0.0 },
      aminoacidos: { lys: 1100.0, leu: 1050.0, arg: 950.0, val: 700.0, thr: 600.0, iso: 650.0, phe: 550.0, met: 380.0, his: 420.0, trp: 150.0, tau: 85.0 },
      minerales: { ca: 1850.0, p: 1100.0, fe: 1.5, zn: 2.1, k: 180.0, na: 85.0, mg: 25.0, cu: 0.1 },
      vitaminas: { a: 45.0, d3: 0.8, e: 0.4, b3: 4.5, b12: 0.4, b6: 0.3, b1: 0.1, b2: 0.2, b5: 0.8, b9: 5.0, colina: 65.0 },
      acidosGrasos: { o6: 3.2, o3: 0.3, pufa: 3.5, mufa: 6.8, sfa: 4.2 }
    }
  },
  { 
    id: "MP-002", nombre: "Salmón Fresco", tipo: "Pescados", cantidad: 450, estado: "Pendiente",
    perfil: {
      macros: { kcal: 208.0, protein: 20.4, fat: 13.4, moisture: 64.9, ash: 1.3, fiber: 0.0 },
      aminoacidos: { lys: 1870.0, leu: 1650.0, arg: 1220.0, val: 1050.0, thr: 890.0, iso: 940.0, phe: 790.0, met: 600.0, his: 600.0, trp: 230.0, tau: 130.0 },
      minerales: { ca: 15.0, p: 252.0, fe: 0.3, zn: 0.4, k: 363.0, na: 44.0, mg: 29.0, cu: 0.05 },
      vitaminas: { a: 12.0, d3: 11.0, e: 1.1, b3: 7.8, b12: 3.2, b6: 0.6, b1: 0.2, b2: 0.1, b5: 0.9, b9: 25.0, colina: 90.0 },
      acidosGrasos: { o6: 0.2, o3: 2.5, pufa: 3.9, mufa: 3.8, sfa: 3.1 }
    }
  },
  { 
    id: "MP-003", nombre: "Pulpa de Remolacha", tipo: "Fibras/Vegetales", cantidad: 800, estado: "Aprobado",
    perfil: {
      macros: { kcal: 290.0, protein: 8.5, fat: 0.6, moisture: 10.0, ash: 6.5, fiber: 18.0 },
      aminoacidos: { lys: 350.0, leu: 450.0, arg: 300.0, val: 380.0, thr: 290.0, iso: 250.0, phe: 280.0, met: 120.0, his: 180.0, trp: 90.0, tau: 0.0 },
      minerales: { ca: 850.0, p: 100.0, fe: 25.0, zn: 3.0, k: 450.0, na: 150.0, mg: 250.0, cu: 0.8 },
      vitaminas: { a: 0.0, d3: 0.0, e: 0.0, b3: 1.5, b12: 0.0, b6: 0.1, b1: 0.1, b2: 0.1, b5: 0.3, b9: 15.0, colina: 30.0 },
      acidosGrasos: { o6: 0.3, o3: 0.0, pufa: 0.3, mufa: 0.1, sfa: 0.1 }
    }
  }
];

// ─── Componente de Celda de Dato ─────────────────────────────────
const DataCell = ({ label, value, unit }: { label: string, value: number, unit: string }) => (
  <div className="flex justify-between items-center py-1 border-b border-neutral-800/50 last:border-0">
    <span className="text-xs text-neutral-400">{label}</span>
    <span className="text-sm font-mono text-[#FFFF00]">{value.toFixed(1)} <span className="text-[10px] text-neutral-500">{unit}</span></span>
  </div>
);

// ─── Componente Principal ─────────────────────────────────────────
export default function MateriaPrima() {
  const [lotes, setLotes] = useState<MateriaPrima[]>(dbMaterias);
  const [selectedLote, setSelectedLote] = useState<MateriaPrima | null>(dbMaterias[0]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar Filtros (Se mantiene igual, ajustamos estilos) */}
        <aside className="w-64 bg-black border-r border-neutral-800 p-4 overflow-y-auto">
          <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Filtros</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Buscar ingrediente..."
              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white placeholder:text-neutral-600 focus:border-[#FFFF00] outline-none"
            />
            <select className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white outline-none">
              <option>Todos los estados</option>
              <option>Pendiente</option>
              <option>Aprobado</option>
              <option>Rechazado</option>
            </select>
            <button className="w-full bg-neutral-800 text-white border border-neutral-700 text-sm font-bold py-2 rounded-md hover:bg-neutral-700 transition">
              Limpiar Filtros
            </button>
          </div>
        </aside>

        {/* Listado Central */}
        <section className="flex-1 bg-neutral-900 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Base de Datos de Materias Primas</h1>
            <button className="bg-[#FFFF00] text-black font-bold py-2 px-4 rounded-xl text-sm hover:scale-105 transition-transform shadow-lg shadow-yellow-500/10">
              + Nuevo Ingrediente
            </button>
          </div>

          <div className="space-y-3">
            {lotes.map((lote) => (
              <div
                key={lote.id}
                onClick={() => setSelectedLote(lote)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedLote?.id === lote.id
                    ? "border-[#FFFF00] bg-neutral-800"
                    : "border-neutral-800 bg-black hover:border-neutral-600"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white">{lote.nombre}</h3>
                    <p className="text-xs text-neutral-500 font-mono mt-1">{lote.id} · {lote.tipo}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    lote.estado === 'Aprobado' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    lote.estado === 'Rechazado' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                    'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                  }`}>
                    {lote.estado}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Panel Derecho: Matriz Nutricional Clínica (Ensanchado a w-[600px]) */}
        <aside className="w-[600px] bg-black border-l border-neutral-800 p-6 overflow-y-auto custom-scrollbar">
          {selectedLote ? (
            <div className="space-y-6">
              
              {/* Cabecera del Panel */}
              <div className="pb-4 border-b border-neutral-800">
                <h2 className="text-xl font-black text-white mb-1">{selectedLote.nombre}</h2>
                <div className="flex items-center gap-4 text-sm font-mono text-neutral-500">
                  <span>REF: {selectedLote.id}</span>
                  <span>STOCK: {selectedLote.cantidad} kg</span>
                </div>
              </div>

              {/* Matriz Clínica - Grid 2 columnas */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* MACROS */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Macros (%)</h3>
                  <DataCell label="Calories" value={selectedLote.perfil.macros.kcal} unit="kcal" />
                  <DataCell label="Crude Protein" value={selectedLote.perfil.macros.protein} unit="%" />
                  <DataCell label="Crude Fat" value={selectedLote.perfil.macros.fat} unit="%" />
                  <DataCell label="Moisture" value={selectedLote.perfil.macros.moisture} unit="%" />
                  <DataCell label="Ash" value={selectedLote.perfil.macros.ash} unit="%" />
                  <DataCell label="Fiber" value={selectedLote.perfil.macros.fiber} unit="%" />
                </div>

                {/* FATTY ACIDS */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Fatty Acids (g/mg)</h3>
                  <DataCell label="Omega-6 (LA)" value={selectedLote.perfil.acidosGrasos.o6} unit="g" />
                  <DataCell label="Omega-3 (EPA/DHA)" value={selectedLote.perfil.acidosGrasos.o3} unit="g" />
                  <DataCell label="Polyunsaturated" value={selectedLote.perfil.acidosGrasos.pufa} unit="g" />
                  <DataCell label="Monounsaturated" value={selectedLote.perfil.acidosGrasos.mufa} unit="g" />
                  <DataCell label="Saturated Fats" value={selectedLote.perfil.acidosGrasos.sfa} unit="g" />
                </div>

                {/* AMINO ACIDS */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 col-span-2">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Essential Amino Acids (mg)</h3>
                  <div className="grid grid-cols-2 gap-x-6">
                    <div>
                      <DataCell label="Lysine" value={selectedLote.perfil.aminoacidos.lys} unit="mg" />
                      <DataCell label="Leucine" value={selectedLote.perfil.aminoacidos.leu} unit="mg" />
                      <DataCell label="Arginine" value={selectedLote.perfil.aminoacidos.arg} unit="mg" />
                      <DataCell label="Valine" value={selectedLote.perfil.aminoacidos.val} unit="mg" />
                      <DataCell label="Threonine" value={selectedLote.perfil.aminoacidos.thr} unit="mg" />
                      <DataCell label="Isoleucine" value={selectedLote.perfil.aminoacidos.iso} unit="mg" />
                    </div>
                    <div>
                      <DataCell label="Phenylalanine" value={selectedLote.perfil.aminoacidos.phe} unit="mg" />
                      <DataCell label="Methionine" value={selectedLote.perfil.aminoacidos.met} unit="mg" />
                      <DataCell label="Histidine" value={selectedLote.perfil.aminoacidos.his} unit="mg" />
                      <DataCell label="Tryptophan" value={selectedLote.perfil.aminoacidos.trp} unit="mg" />
                      <DataCell label="Taurine" value={selectedLote.perfil.aminoacidos.tau} unit="mg" />
                    </div>
                  </div>
                </div>

                {/* MINERALS */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Minerals (mg)</h3>
                  <DataCell label="Calcium" value={selectedLote.perfil.minerales.ca} unit="mg" />
                  <DataCell label="Phosphorus" value={selectedLote.perfil.minerales.p} unit="mg" />
                  <DataCell label="Iron" value={selectedLote.perfil.minerales.fe} unit="mg" />
                  <DataCell label="Zinc" value={selectedLote.perfil.minerales.zn} unit="mg" />
                  <DataCell label="Potassium" value={selectedLote.perfil.minerales.k} unit="mg" />
                  <DataCell label="Sodium" value={selectedLote.perfil.minerales.na} unit="mg" />
                  <DataCell label="Magnesium" value={selectedLote.perfil.minerales.mg} unit="mg" />
                  <DataCell label="Copper" value={selectedLote.perfil.minerales.cu} unit="mg" />
                </div>

                {/* VITAMINS */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Vitamins (mg/mcg)</h3>
                  <DataCell label="Vitamin A" value={selectedLote.perfil.vitaminas.a} unit="mg" />
                  <DataCell label="Vitamin D3" value={selectedLote.perfil.vitaminas.d3} unit="mcg" />
                  <DataCell label="Vitamin E" value={selectedLote.perfil.vitaminas.e} unit="mg" />
                  <DataCell label="B3 (Niacin)" value={selectedLote.perfil.vitaminas.b3} unit="mg" />
                  <DataCell label="B12" value={selectedLote.perfil.vitaminas.b12} unit="mcg" />
                  <DataCell label="B6" value={selectedLote.perfil.vitaminas.b6} unit="mg" />
                  <DataCell label="B1 (Thiamine)" value={selectedLote.perfil.vitaminas.b1} unit="mg" />
                  <DataCell label="B9 (Folate)" value={selectedLote.perfil.vitaminas.b9} unit="mcg" />
                </div>

              </div>

              {/* Botones de acción */}
              <div className="pt-4 flex gap-2">
                <button className="flex-1 bg-neutral-800 text-white font-bold py-3 rounded-xl border border-neutral-700 hover:bg-neutral-700 transition">
                  Editar Perfil
                </button>
                <button className="flex-1 bg-[#FFFF00] text-black font-bold py-3 rounded-xl hover:bg-yellow-400 transition">
                  Aprobar Lote
                </button>
              </div>

            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-500">
              Selecciona un ingrediente para ver su matriz clínica
            </div>
          )}
        </aside>

      </div>
    </div>
  );
}