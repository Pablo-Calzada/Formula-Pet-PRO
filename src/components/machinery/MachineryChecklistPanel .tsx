import React, { useState } from "react";
import SlideOverPanel from "@/components/shared/SlideOverPanel";
import StatCard from "@/components/shared/StatCard";
import StatusBadge from "@/components/shared/StatusBadge";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
interface MachineryChecklistPanelProps {
  machine?: { id: string; name: string };
  onClose: () => void;
  onSave?: (data: { checks: Record<string, boolean>; notes: string }) => void;
}
// ─── Datos de ejemplo ──────────────────────────────
const CHECKS = [
  { id: "c1", label: "Lubricación revisada", group: "Mecánico" },
  { id: "c2", label: "Tornillería ajustada", group: "Mecánico" },
  { id: "c3", label: "Limpieza realizada", group: "Higiene" },
  { id: "c4", label: "Seguridad verificada", group: "Seguridad" },
];

export function MachineryChecklistPanel({ machine, onClose, onSave }: MachineryChecklistPanelProps) {
  const [checks, setChecks] = useState(Object.fromEntries(CHECKS.map(c => [c.id, false])));
  const [notes, setNotes] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const toggle = (id : string) => setChecks(p => ({ ...p, [id]: !p[id] }));
  const done = Object.values(checks).filter(Boolean).length;
  const total = CHECKS.length;
  const pct = Math.round((done / total) * 100);
  const groups = [...new Set(CHECKS.map(c => c.group))];

  return (
    <SlideOverPanel
      open={!!machine}
      title={`Checklist · ${machine?.name ?? "Máquina"}`}
      onClose={onClose}
    >
      <div className="space-y-5">

        {/* Progreso */}
        <StatCard title="Progreso de revisión">
          <div className="flex justify-between mb-1.5">
            <span className="text-xs font-mono text-slate-500">Completado</span>
            <span className={`text-xs font-mono font-bold ${pct === 100 ? "text-emerald-400" : "text-amber-400"}`}>
              {done}/{total}
            </span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-500 ${pct === 100 ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${pct}%` }} />
          </div>
        </StatCard>

        {/* Checklist por grupos */}
        {groups.map(group => (
          <div key={group}>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-2">{group}</p>
            <div className="space-y-2">
              {CHECKS.filter(c => c.group === group).map(c => (
                <label
                  key={c.id}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-all border ${
                    checks[c.id] ? "bg-emerald-900/20 border-emerald-700/40" : "bg-slate-800/40 border-slate-700/40 hover:border-slate-600"
                  }`}
                  onClick={() => toggle(c.id)}
                >
                  <StatusBadge
                    status={checks[c.id] ? "operativa" : "no operativa"}
                  >
                    {checks[c.id] ? "OK" : "Pendiente"}
                  </StatusBadge>
                  <span className={`text-sm ${checks[c.id] ? "text-slate-400 line-through" : "text-slate-200"}`}>
                    {c.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* Notas / Observaciones */}
        <StatCard title="Observaciones del técnico">
          <textarea
            className="w-full px-3 py-2 border rounded bg-slate-800 text-slate-100 placeholder-slate-500"
            rows={4}
            placeholder="Anotaciones adicionales…"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </StatCard>

        {/* Botones */}
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 bg-slate-600 text-white rounded hover:bg-slate-500"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-500"
            onClick={() => setConfirmOpen(true)}
          >
            Guardar revisión
          </button>
        </div>
      </div>

      {/* Confirmación antes de guardar */}
      <ConfirmDialog
        trigger={confirmOpen}
        onConfirm={() => { onSave?.({ checks, notes }); setConfirmOpen(false); }}
        title="Confirmar guardado"
        description="¿Deseas guardar los cambios del checklist?"
      />
    </SlideOverPanel>
  );
}