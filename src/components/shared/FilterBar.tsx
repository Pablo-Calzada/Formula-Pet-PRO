import React, { useState } from "react";

type FilterBarProps = {
  onFilter?: (filters: {
    estado: string;
    desde: string;
    hasta: string;
    soloActivos: boolean;
  }) => void;
};

export default function FilterBar({ onFilter }: FilterBarProps) {
  const [estado, setEstado] = useState("Todos");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [soloActivos, setSoloActivos] = useState(false);

  const handleFilter = () => {
    onFilter?.({ estado, desde, hasta, soloActivos });
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-4 items-end">
      <div>
        <label className="block text-sm text-gray-600">Estado</label>
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className="mt-1 border rounded-lg px-3 py-2"
        >
          <option>Todos</option>
          <option>Activo</option>
          <option>Inactivo</option>
        </select>
      </div>

      <div>
        <label className="block text-sm text-gray-600">Desde</label>
        <input
          type="date"
          value={desde}
          onChange={(e) => setDesde(e.target.value)}
          className="mt-1 border rounded-lg px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600">Hasta</label>
        <input
          type="date"
          value={hasta}
          onChange={(e) => setHasta(e.target.value)}
          className="mt-1 border rounded-lg px-3 py-2"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={soloActivos}
          onChange={(e) => setSoloActivos(e.target.checked)}
          className="rounded"
        />
        <label className="text-sm text-gray-600">Solo activos</label>
      </div>

      <button
        onClick={handleFilter}
        className="ml-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Filtrar
      </button>
    </div>
  );
}