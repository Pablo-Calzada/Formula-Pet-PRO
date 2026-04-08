import React, { useState } from "react";
import Header from "../../components/shared/Header";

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
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header personalizado */}
      <Header />

      {/* Contenido principal */}
      <div className="flex flex-1 overflow-hidden">

        {/* Filtros / Sidebar */}
        <aside className="w-64 bg-white p-4 border-r overflow-y-auto">
          <h2 className="font-semibold mb-4">Filtros</h2>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Buscar por nombre"
              className="w-full px-3 py-2 border rounded"
            />
            <select className="w-full px-3 py-2 border rounded">
              <option>Estado</option>
              <option>Pendiente</option>
              <option>Aprobado</option>
              <option>Rechazado</option>
            </select>
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Aplicar
            </button>
          </div>
        </aside>

        {/* Listado de lotes */}
        <section className="flex-1 bg-gray-50 p-4 overflow-y-auto">
          <h2 className="font-semibold mb-4">Listado de Equipos</h2>
          <div className="space-y-2">
            {lotes.map((lote) => (
              <div
                key={lote.id}
                className={`bg-white p-3 rounded shadow hover:bg-gray-100 cursor-pointer flex justify-between items-center ${
                  selectedLote?.id === lote.id ? "border-l-4 border-blue-600" : ""
                }`}
                onClick={() => setSelectedLote(lote)}
              >
                <span>{`Equipo ${lote.id} - ${lote.nombre}`}</span>
                <span className="text-sm text-gray-500">{lote.estado}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Panel de detalle / edición */}
        <aside className="w-96 bg-white p-4 border-l overflow-y-auto">
          <h2 className="font-semibold mb-4">Detalle / Edición</h2>
          {selectedLote ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nombre del equipo
                </label>
                <input
                  type="text"
                  className="mt-1 w-full px-3 py-2 border rounded"
                  value={selectedLote.nombre}
                  onChange={(e) =>
                    setSelectedLote({ ...selectedLote, nombre: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Cantidad de unidades
                </label>
                <input
                  type="number"
                  className="mt-1 w-full px-3 py-2 border rounded"
                  value={selectedLote.cantidad}
                  onChange={(e) =>
                    setSelectedLote({ ...selectedLote, cantidad: Number(e.target.value) })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Estado</label>
                <select
                  className="mt-1 w-full px-3 py-2 border rounded"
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
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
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
            <p className="text-gray-500">Selecciona un equipo para ver los detalles</p>
          )}
        </aside>

      </div>
    </div>
  );
}
