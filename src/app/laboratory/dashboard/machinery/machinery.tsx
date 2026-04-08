import React, { useState, useMemo } from "react";
import AppShell from "@/components/shared/AppShell";
import Header from "@/components/shared/Header";
import DataTable from "@/components/shared/DataTable";
import StatusBadge from "@/components/shared/StatusBadge";
import SlideOverPanel from "@/components/shared/SlideOverPanel";
import StatCard from "@/components/shared/StatCard";
import SearchInput from "@/components/shared/SearchInput";
import FilterBar from "@/components/shared/FilterBar";
import EmptyState from "@/components/shared/EmptyState";
import ConfirmDialog from "@/components/shared/ConfirmDialog";

interface Machine {
  id: number;
  name: string;
  status: "operativa" | "no operativa" | "en mantenimiento";
  lastCheck: string;
}

interface DataTableProps {
  columns: Array<{
    header: string;
    accessor: string;
    cell?: (row: Machine) => React.ReactNode;
  }>;
  data: Machine[];
  onRowClick: (machine: Machine) => void;
}

const mockMachines: Machine[] = [
  { id: 1, name: "Máquina 1", status: "operativa", lastCheck: "2026-04-01" },
  { id: 2, name: "Máquina 2", status: "no operativa", lastCheck: "2026-03-28" },
  { id: 3, name: "Máquina 3", status: "en mantenimiento", lastCheck: "2026-03-30" },
];

export default function MachineryPage() {
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const [isSlideOverOpen, setSlideOverOpen] = useState(false);

  // Estados de búsqueda y filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [filterState, setFilterState] = useState({
    estado: "Todos",
    desde: "",
    hasta: "",
    soloActivos: false,
  });

  // Filtrado de máquinas según búsqueda y filtros
  const filteredMachines = useMemo(() => {
    return mockMachines.filter((machine) => {
      const matchesSearch = machine.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesEstado =
        filterState.estado === "Todos" ||
        (filterState.estado === "Activo" && machine.status === "operativa") ||
        (filterState.estado === "Inactivo" && machine.status !== "operativa");

      // Aquí podrías agregar filtrado por fechas si lo necesitas
      return matchesSearch && matchesEstado;
    });
  }, [searchTerm, filterState]);

  return (
    <AppShell>
      <Header />
      <div className="p-6 space-y-6">
        {/* Zona de búsqueda y filtros */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Buscar máquina..." />
          <FilterBar onFilter={setFilterState} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Listado de máquinas */}
          <div className="bg-white shadow-sm rounded-md p-4 h-[600px] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Listado de Máquinas</h3>
            {filteredMachines.length === 0 ? (
              <EmptyState title="No hay máquinas que coincidan con los filtros" />
            ) : (
              <DataTable
                columns={[
                  { header: "Nombre", accessor: "name" },
                  {
                    header: "Estado",
                    accessor: "status",
                    cell: (row: Machine) => (
                      <StatusBadge status={row.status}>{row.status}</StatusBadge>
                    ),
                  },
                  {
                    header: "Última revisión",
                    accessor: "lastCheck",
                  },
                ]}
                data={filteredMachines}
                onRowClick={(machine: Machine) => {
                  setSelectedMachine(machine);
                  setSlideOverOpen(true);
                }}
              />
            )}
          </div>

          {/* Estado de la máquina seleccionada */}
          <div className="bg-white shadow-sm rounded-md p-4 h-[600px]">
            <h3 className="text-lg font-semibold mb-4">Estado Actual</h3>
            {selectedMachine ? (
              <StatCard title={selectedMachine.name} />
            ) : (
              <EmptyState title="Selecciona una máquina para ver su estado" />
            )}
            {selectedMachine && (
              <div className="space-y-2 mt-4">
                <p>
                  Estado:{" "}
                  <StatusBadge status={selectedMachine.status}>{selectedMachine.status}</StatusBadge>
                </p>
                <p>Última revisión: {selectedMachine.lastCheck}</p>
              </div>
            )}
          </div>

          {/* Panel de revisión técnica */}
          <div className="bg-white shadow-sm rounded-md p-4 h-[600px]">
            <h3 className="text-lg font-semibold mb-4">Revisión Técnica</h3>
            {selectedMachine ? (
              <div className="space-y-4">
                <p>Informe técnico de {selectedMachine.name}</p>
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded-md"
                  onClick={() => alert("Abrir revisión técnica")}
                >
                  Abrir Revisión
                </button>
              </div>
            ) : (
              <EmptyState title="Selecciona una máquina para iniciar revisión técnica" />
            )}
          </div>
        </div>
      </div>

      {/* SlideOver Panel para detalles avanzados */}
      {selectedMachine && (
        <SlideOverPanel
          open={isSlideOverOpen}
          title={`Detalles de ${selectedMachine.name}`}
          onClose={() => setSlideOverOpen(false)}
        >
          <p>Estado: {selectedMachine.status}</p>
          <p>Última revisión: {selectedMachine.lastCheck}</p>
          <ConfirmDialog
            trigger={
              <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded">
                Eliminar máquina
              </button>
            }
            title="Confirmar eliminación"
            description="¿Estás seguro de que quieres eliminar esta máquina?"
            onConfirm={() => alert("Máquina eliminada")}
          />
        </SlideOverPanel>
      )}
    </AppShell>
  );
}