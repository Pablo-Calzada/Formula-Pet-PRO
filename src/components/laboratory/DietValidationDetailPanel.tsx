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

export function DietValidationDetailPanel({ diet = SAMPLE_DIET, onClose, onApprove, onReject }) {
  const total = diet.ingredients.reduce((s, i) => s + i.pct, 0);
  return (
    <div className="h-full flex flex-col bg-slate-900 border-l border-slate-700/60">
      <div className="px-6 py-5 border-b border-slate-700/60 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-0.5">Detalle de dieta</p>
          <h3 className="text-base font-bold text-slate-100">{diet.name}</h3>
          <p className="text-xs font-mono text-slate-500 mt-0.5">{diet.id}</p>
        </div>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl leading-none">×</button>
      </div>
 
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
        {diet.alerts.length > 0 && (
          <div className="space-y-2">
            {diet.alerts.map((a, i) => (
              <div key={i} className={`flex items-start gap-2 px-3 py-2.5 rounded-lg border text-xs font-mono ${
                a.type === "error" ? "bg-rose-900/20 border-rose-700/50 text-rose-300" : "bg-amber-900/20 border-amber-700/50 text-amber-300"
              }`}>
                <span className="text-base flex-shrink-0">{a.type === "error" ? "⛔" : "⚠️"}</span>
                {a.msg}
              </div>
            ))}
          </div>
        )}
 
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-3">Ingredientes</p>
          <div className="space-y-2.5">
            {diet.ingredients.map((ing, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-slate-300 font-medium truncate">{ing.name}</span>
                    <span className="text-xs font-mono text-amber-400 ml-2 flex-shrink-0">{ing.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500/60 rounded-full" style={{ width: `${ing.pct}%` }} />
                  </div>
                </div>
                <span className="text-xs font-mono text-slate-500 w-14 text-right">{ing.kg} kg</span>
              </div>
            ))}
            <div className="flex justify-between pt-2 border-t border-slate-700/60">
              <span className="text-xs font-mono text-slate-500">Total</span>
              <span className={`text-xs font-mono font-bold ${Math.abs(total - 100) < 0.1 ? "text-emerald-400" : "text-rose-400"}`}>{total.toFixed(1)}%</span>
            </div>
          </div>
        </div>
 
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-3">Valores nutricionales</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Proteína", val: `${diet.nutrition.protein}%`,      ok: diet.nutrition.protein >= 18 },
              { label: "Grasa",    val: `${diet.nutrition.fat}%`,          ok: true },
              { label: "Fibra",    val: `${diet.nutrition.fiber}%`,        ok: true },
              { label: "Energía",  val: `${diet.nutrition.energy} kcal`,   ok: true },
              { label: "Humedad",  val: `${diet.nutrition.moisture}%`,     ok: diet.nutrition.moisture < 14 },
            ].map(n => (
              <div key={n.label} className="bg-slate-800/60 border border-slate-700/50 rounded-lg p-3 text-center">
                <p className={`text-sm font-bold font-mono ${n.ok ? "text-emerald-400" : "text-rose-400"}`}>{n.val}</p>
                <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
 
      <div className="px-6 py-4 border-t border-slate-700/60 bg-slate-800/40 flex items-center justify-between">
        <Btn variant="ghost" onClick={onClose}>Cerrar</Btn>
        <div className="flex gap-2">
          <Btn variant="danger" onClick={() => onReject?.(diet)}>Rechazar</Btn>
          <Btn variant="success" onClick={() => onApprove?.(diet)}>Aprobar dieta</Btn>
        </div>
      </div>
    </div>
  );
}
 