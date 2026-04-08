"use client";
import React, { useState } from "react";
import Header from "../../../../components/shared/Header";

// ─── Tipos ───────────────────────────────────────────────
interface Lote {
  id: string;
  nombre: string;
  cantidad: number;
  estado: "Pendiente" | "Aprobado" | "Rechazado";
}

// ─── Datos mock ──────────────────────────────────────────
const mockLotes: Lote[] = [
  { id: "#001", nombre: "Molino Harinero Industrial", cantidad: 2, estado: "Aprobado" },
  { id: "#002", nombre: "Extrusora de Pellets", cantidad: 1, estado: "Pendiente" },
  { id: "#003", nombre: "Secador Rotativo", cantidad: 3, estado: "Rechazado" },
  { id: "#004", nombre: "Mezcladora de Paletas", cantidad: 2, estado: "Pendiente" },
  { id: "#005", nombre: "Prensa Hidráulica", cantidad: 1, estado: "Aprobado" },
  { id: "#006", nombre: "Transportador de Tornillo", cantidad: 4, estado: "Pendiente" },
];

// ─── Componente ─────────────────────────────────────────
export default function Maquinaria() {
  const [lotes, setLotes] = useState<Lote[]>(mockLotes);
  const [selectedLote, setSelectedLote] = useState<Lote | null>(mockLotes[0]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">


      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        <aside className="w-64 bg-black border-r border-neutral-800 p-4 overflow-y-auto">
          <h2 className="font-semibold mb-4">Filtros</h2>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Buscar por nombre"
              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-[#FFFF00] outline-none"
            />

            <select className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-white">
              <option>Estado</option>
              <option>Pendiente</option>
              <option>Aprobado</option>
              <option>Rechazado</option>
            </select>

            <button className="w-full bg-[#FFFF00] text-black font-bold py-2 rounded hover:bg-[#e6e600] transition">
              Aplicar
            </button>
          </div>
        </aside>

        {/* Listado */}
        <section className="flex-1 bg-neutral-900 p-4 overflow-y-auto">
          <h2 className="font-semibold mb-4">Listado de Equipos</h2>

          <div className="space-y-2">
            {lotes.map((lote) => (
              <div
                key={lote.id}
                onClick={() => setSelectedLote(lote)}
                className={`p-3 rounded-lg border border-neutral-800 cursor-pointer flex justify-between items-center transition-all
                hover:bg-neutral-800
                ${
                  selectedLote?.id === lote.id
                    ? "border-l-4 border-[#FFFF00] bg-neutral-800"
                    : ""
                }`}
              >
                <span className="font-medium">
                  {`Equipo ${lote.id} - ${lote.nombre}`}
                </span>

                <span className="text-sm text-neutral-400">
                  {lote.estado}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Panel derecho */}
        <aside className="w-96 bg-black border-l border-neutral-800 p-4 overflow-y-auto">
          <h2 className="font-semibold mb-4">Detalle / Edición</h2>

          {selectedLote ? (
            <div className="space-y-4">

              <div>
                <label className="block text-sm text-neutral-400">
                  Nombre del equipo
                </label>
                <input
                  type="text"
                  className="mt-1 w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-white"
                  value={selectedLote.nombre}
                  onChange={(e) =>
                    setSelectedLote({ ...selectedLote, nombre: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-400">
                  Cantidad de unidades
                </label>
                <input
                  type="number"
                  className="mt-1 w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-white"
                  value={selectedLote.cantidad}
                  onChange={(e) =>
                    setSelectedLote({
                      ...selectedLote,
                      cantidad: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-400">
                  Estado
                </label>
                <select
                  className="mt-1 w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded text-white"
                  value={selectedLote.estado}
                  onChange={(e) =>
                    setSelectedLote({
                      ...selectedLote,
                      estado: e.target.value as Lote["estado"],
                    })
                  }
                >
                  <option>Pendiente</option>
                  <option>Aprobado</option>
                  <option>Rechazado</option>
                </select>
              </div>

              <button
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                onClick={() =>
                  setLotes((prev) =>
                    prev.map((l) => (l.id === selectedLote.id ? selectedLote : l))
                  )
                }
              >
                Guardar Cambios
              </button>
            </div>
          ) : (
            <p className="text-neutral-500">
              Selecciona un equipo para ver los detalles
            </p>
          )}
        </aside>

      </div>
    </div>
  );
}