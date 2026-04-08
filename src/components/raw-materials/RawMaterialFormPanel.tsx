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


export function RawMaterialFormPanel({ material = null, onClose, onSave }) {
  const isEdit = !!material;
  const [form, setForm] = useState({
    name: "", type: "Cereal", stock: "", protein: "", fat: "", fiber: "", moisture: "", notes: "",
    ...material,
  });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
 
  return (
    <div className="h-full flex flex-col bg-slate-900 border-l border-slate-700/60">
      <div className="px-6 py-5 border-b border-slate-700/60 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-0.5">
            {isEdit ? "Editar material" : "Nuevo material"}
          </p>
          <h3 className="text-base font-bold text-slate-100">{isEdit ? form.name : "Crear materia prima"}</h3>
        </div>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl leading-none">×</button>
      </div>
 
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        <FormField label="Nombre del material">
          <Input value={form.name} onChange={set("name")} placeholder="ej. Harina de maíz" />
        </FormField>
        <FormField label="Tipo">
          <Select value={form.type} onChange={set("type")}>
            {["Cereal","Proteína","Grasa","Mineral","Vitamina","Aditivo"].map(t => <option key={t}>{t}</option>)}
          </Select>
        </FormField>
        <FormField label="Stock actual (kg / L)">
          <Input type="number" value={form.stock} onChange={set("stock")} placeholder="0" />
        </FormField>
 
        <div className="pt-1"><Divider label="Propiedades nutricionales" /></div>
        <div className="grid grid-cols-2 gap-3">
          {[["protein","Proteína (%)"],["fat","Grasa (%)"],["fiber","Fibra (%)"],["moisture","Humedad (%)"]].map(([k,l]) => (
            <FormField key={k} label={l}>
              <Input type="number" step="0.1" value={form[k]} onChange={set(k)} placeholder="0.0" />
            </FormField>
          ))}
        </div>
        <FormField label="Observaciones">
          <Textarea rows={3} value={form.notes} onChange={set("notes")} placeholder="Proveedor, almacenaje…" />
        </FormField>
      </div>
 
      <div className="px-6 py-4 border-t border-slate-700/60 bg-slate-800/40 flex items-center justify-end gap-2">
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn onClick={() => onSave?.(form)}>{isEdit ? "Guardar cambios" : "Crear material"}</Btn>
      </div>
    </div>
  );
}
 