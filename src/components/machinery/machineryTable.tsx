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
const machBadge = (s) =>
  s === "operational" ? { v: "success", label: "Operativa",     icon: "🟢" } :
  s === "maintenance" ? { v: "warning", label: "Mantenimiento", icon: "🟡" } :
                        { v: "danger",  label: "Avería",         icon: "🔴" };
 
export function MachineryTable({ onChecklist }) {
  return (
    <Card>
      <div className="px-5 py-4 border-b border-slate-700/60 flex items-center justify-between gap-4 flex-wrap">
        <SectionTitle icon="⚙️" title="Maquinaria" subtitle="Estado del parque de equipos" />
        <Btn onClick={() => {}}>+ Registrar equipo</Btn>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-800/50">
            <tr><Th>Máquina</Th><Th>Estado</Th><Th>Última revisión</Th><Th className="text-right">Acciones</Th></tr>
          </thead>
          <tbody>
            {MACHINERY.map(m => {
              const st = machBadge(m.status);
              const days = Math.floor((Date.now() - new Date(m.lastReview)) / 86400000);
              return (
                <tr key={m.id} className="hover:bg-slate-800/40 transition-colors group">
                  <Td>
                    <div className="flex items-center gap-2">
                      <span>{st.icon}</span>
                      <span className="font-semibold text-slate-200">{m.name}</span>
                    </div>
                  </Td>
                  <Td><Badge variant={st.v}>{st.label}</Badge></Td>
                  <Td>
                    <span className="font-mono text-slate-300 text-xs">{m.lastReview}</span>
                    <span className={`ml-2 text-[10px] font-mono ${days > 60 ? "text-rose-400" : "text-slate-600"}`}>hace {days}d</span>
                  </Td>
                  <Td className="text-right">
                    <button onClick={() => onChecklist?.(m)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-lg font-mono">
                      Ver checklist
                    </button>
                  </Td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
 