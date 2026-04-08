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


export function MachineryChecklistPanel({ machine, onClose, onSave }) {
  const [checks, setChecks] = useState(Object.fromEntries(CHECKS.map(c => [c.id, false])));
  const [notes, setNotes] = useState("");
  const toggle = id => setChecks(p => ({ ...p, [id]: !p[id] }));
  const done  = Object.values(checks).filter(Boolean).length;
  const total = CHECKS.length;
  const pct   = Math.round((done / total) * 100);
  const groups = [...new Set(CHECKS.map(c => c.group))];
 
  return (
    <div className="h-full flex flex-col bg-slate-900 border-l border-slate-700/60">
      <div className="px-6 py-5 border-b border-slate-700/60 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-0.5">Checklist de revisión</p>
          <h3 className="text-base font-bold text-slate-100">{machine?.name ?? "Máquina"}</h3>
        </div>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl leading-none">×</button>
      </div>
 
      <div className="px-6 pt-4 pb-2">
        <div className="flex justify-between mb-1.5">
          <span className="text-xs font-mono text-slate-500">Progreso</span>
          <span className={`text-xs font-mono font-bold ${pct === 100 ? "text-emerald-400" : "text-amber-400"}`}>{done}/{total}</span>
        </div>
        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all duration-500 ${pct === 100 ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${pct}%` }} />
        </div>
      </div>
 
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
        {groups.map(group => (
          <div key={group}>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-600 mb-2">{group}</p>
            <div className="space-y-1.5">
              {CHECKS.filter(c => c.group === group).map(c => (
                <label key={c.id} onClick={() => toggle(c.id)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer transition-all border ${
                    checks[c.id] ? "bg-emerald-900/20 border-emerald-700/40" : "bg-slate-800/40 border-slate-700/40 hover:border-slate-600"
                  }`}>
                  <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-all ${
                    checks[c.id] ? "bg-emerald-500" : "bg-slate-700 border border-slate-600"
                  }`}>
                    {checks[c.id] && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className={`text-sm ${checks[c.id] ? "text-slate-400 line-through" : "text-slate-200"}`}>{c.label}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        <FormField label="Observaciones del técnico">
          <Textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Anotaciones adicionales…" />
        </FormField>
      </div>
 
      <div className="px-6 py-4 border-t border-slate-700/60 bg-slate-800/40 flex items-center justify-between">
        <span className="text-xs font-mono text-slate-500">{pct}% completado</span>
        <div className="flex gap-2">
          <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
          <Btn variant="success" onClick={() => onSave?.({ checks, notes })}>Guardar revisión</Btn>
        </div>
      </div>
    </div>
  );
}