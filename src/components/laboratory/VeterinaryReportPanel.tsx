import React from "react";
import SlideOverPanel from "@/components/shared/SlideOverPanel";
import StatCard from "@/components/shared/StatCard";
import DataTable from "@/components/shared/DataTable";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface AnalyticalResult {
  test: string;
  val: string;
  ref: string;
  ok: boolean;
}

interface ReportAnimal {
  id: string;
  species: string;
  breed: string;
}

export interface VetReport {
  caseId: string;
  date: string;
  vet: string;
  animal: ReportAnimal;
  summary: string;
  results: AnalyticalResult[];
  observations: string;
}

interface VeterinaryReportPanelProps {
  open: boolean;
  report: VetReport;
  onClose: () => void;
  onExport?: (report: VetReport) => void;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export default function VeterinaryReportPanel({
  open,
  report,
  onClose,
  onExport,
}: VeterinaryReportPanelProps) {
  // Columnas para DataTable
  const columns = [
    { header: "Parámetro", accessor: "test" as const },
    {
      header: "Resultado",
      accessor: "val" as const,
      cell: (row: AnalyticalResult) => (
        <span className={`font-mono font-bold ${row.ok ? "text-green-400" : "text-red-400"}`}>
          {row.val}
        </span>
      ),
    },
    { header: "Referencia", accessor: "ref" as const },
    {
      header: "Estado",
      accessor: "ok" as const,
      cell: (row: AnalyticalResult) => (
        <span
          className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border ${
            row.ok
              ? "bg-green-500/10 text-green-400 border-green-500/20"
              : "bg-red-500/10 text-red-400 border-red-500/20"
          }`}
        >
          {row.ok ? "Normal" : "Alterado"}
        </span>
      ),
    },
  ];

  return (
    <SlideOverPanel
      open={open}
      title={`Informe · ${report.caseId}`}
      onClose={onClose}
    >
      <div className="space-y-6 pb-4">

        {/* ── Datos del animal (3 StatCards) ── */}
        <section>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Datos del animal
          </p>
          <div className="grid grid-cols-3 gap-3">
            <StatCard title="Animal">
              <p className="text-sm font-mono font-bold text-white">{report.animal.id}</p>
            </StatCard>
            <StatCard title="Especie">
              <p className="text-sm font-bold text-white">{report.animal.species}</p>
            </StatCard>
            <StatCard title="Raza">
              <p className="text-sm font-bold text-white">{report.animal.breed}</p>
            </StatCard>
          </div>
        </section>

        {/* ── Resumen ── */}
        <section>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
            Resumen del caso
          </p>
          <StatCard title="">
            <p className="text-sm text-neutral-300 leading-relaxed">{report.summary}</p>
          </StatCard>
        </section>

        {/* ── Resultados analíticos con DataTable ── */}
        <section>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
            Resultados analíticos
          </p>
          <DataTable<AnalyticalResult>
            columns={columns}
            data={report.results}
          />
        </section>

        {/* ── Observaciones ── */}
        <section>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-2">
            Observaciones y recomendaciones
          </p>
          <StatCard title="">
            <p className="text-sm text-yellow-200/80 leading-relaxed">{report.observations}</p>
          </StatCard>
        </section>

        {/* ── Exportar + Firma ── */}
        <section className="flex items-end justify-between pt-2 border-t border-neutral-800">
          <div>
            <p className="text-xs text-neutral-500 font-mono">Generado: {report.date}</p>
            <p className="text-xs text-neutral-400 font-medium mt-0.5">{report.vet}</p>
            <p className="text-[10px] text-neutral-600 font-mono">Veterinario responsable</p>
          </div>
          <button
            onClick={() => onExport?.(report)}
            className="px-4 py-2.5 text-sm font-extrabold text-black bg-[#FFFF00] hover:bg-[#e6e600] rounded-xl transition-colors"
          >
            ↓ Exportar PDF
          </button>
        </section>

      </div>
    </SlideOverPanel>
  );
}