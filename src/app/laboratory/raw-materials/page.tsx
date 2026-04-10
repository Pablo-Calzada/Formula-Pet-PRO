"use client";
import React, { useState } from "react";
interface Perfil {
  macros: { kcal: number; protein: number; fat: number; moisture: number; ash: number; fiber: number };
  aminoacidos: { lys: number; leu: number; arg: number; val: number; thr: number; iso: number; phe: number; met: number; his: number; trp: number; tau: number };
  minerales: { ca: number; p: number; fe: number; zn: number; k: number; na: number; mg: number; cu: number };
  vitaminas: { a: number; d3: number; e: number; b3: number; b12: number; b6: number; b1: number; b2: number; b5: number; b9: number; colina: number };
  acidosGrasos: { o6: number; o3: number; pufa: number; mufa: number; sfa: number };
}

interface Lote {
  id: string;
  nombre: string;
  tipo: string;
  cantidad: number;
  estado: "Aprobado" | "Pendiente" | "Rechazado";
  perfil: Perfil;
}

// ─── Base de Datos Clínica (CORE) ─────────────────────────────────
const dbMaterias = [
  { 
    id: "MP-001", nombre: "Carcasa de Pollo", tipo: "Carnes con hueso", cantidad: 1200, estado: "Aprobado",
    perfil: {
      macros: { kcal: 215.0, protein: 14.5, fat: 15.2, moisture: 63.8, ash: 5.5, fiber: 0.0 },
      aminoacidos: { lys: 1100.0, leu: 1050.0, arg: 950.0, val: 700.0, thr: 600.0, iso: 650.0, phe: 550.0, met: 380.0, his: 420.0, trp: 150.0, tau: 85.0 },
      minerales: { ca: 1850.0, p: 1100.0, fe: 1.5, zn: 2.1, k: 180.0, na: 85.0, mg: 25.0, cu: 0.1 },
      vitaminas: { a: 45.0, d3: 0.8, e: 0.4, b3: 4.5, b12: 0.4, b6: 0.3, b1: 0.1, b2: 0.2, b5: 0.8, b9: 5.0, colina: 65.0 },
      acidosGrasos: { o6: 3.2, o3: 0.3, pufa: 3.5, mufa: 6.8, sfa: 4.2 }
    }
  },
  { 
    id: "MP-002", nombre: "Salmón Fresco", tipo: "Pescados", cantidad: 450, estado: "Pendiente",
    perfil: {
      macros: { kcal: 208.0, protein: 20.4, fat: 13.4, moisture: 64.9, ash: 1.3, fiber: 0.0 },
      aminoacidos: { lys: 1870.0, leu: 1650.0, arg: 1220.0, val: 1050.0, thr: 890.0, iso: 940.0, phe: 790.0, met: 600.0, his: 600.0, trp: 230.0, tau: 130.0 },
      minerales: { ca: 15.0, p: 252.0, fe: 0.3, zn: 0.4, k: 363.0, na: 44.0, mg: 29.0, cu: 0.05 },
      vitaminas: { a: 12.0, d3: 11.0, e: 1.1, b3: 7.8, b12: 3.2, b6: 0.6, b1: 0.2, b2: 0.1, b5: 0.9, b9: 25.0, colina: 90.0 },
      acidosGrasos: { o6: 0.2, o3: 2.5, pufa: 3.9, mufa: 3.8, sfa: 3.1 }
    }
  },
  { 
    id: "MP-003", nombre: "Pulpa de Remolacha", tipo: "Fibras/Vegetales", cantidad: 800, estado: "Rechazado",
    perfil: {
      macros: { kcal: 290.0, protein: 8.5, fat: 0.6, moisture: 10.0, ash: 6.5, fiber: 18.0 },
      aminoacidos: { lys: 350.0, leu: 450.0, arg: 300.0, val: 380.0, thr: 290.0, iso: 250.0, phe: 280.0, met: 120.0, his: 180.0, trp: 90.0, tau: 0.0 },
      minerales: { ca: 850.0, p: 100.0, fe: 25.0, zn: 3.0, k: 450.0, na: 150.0, mg: 250.0, cu: 0.8 },
      vitaminas: { a: 0.0, d3: 0.0, e: 0.0, b3: 1.5, b12: 0.0, b6: 0.1, b1: 0.1, b2: 0.1, b5: 0.3, b9: 15.0, colina: 30.0 },
      acidosGrasos: { o6: 0.3, o3: 0.0, pufa: 0.3, mufa: 0.1, sfa: 0.1 }
    }
  }
];

const perfilVacio = (): Perfil => ({
  macros: { kcal: 0, protein: 0, fat: 0, moisture: 0, ash: 0, fiber: 0 },
  aminoacidos: { lys: 0, leu: 0, arg: 0, val: 0, thr: 0, iso: 0, phe: 0, met: 0, his: 0, trp: 0, tau: 0 },
  minerales: { ca: 0, p: 0, fe: 0, zn: 0, k: 0, na: 0, mg: 0, cu: 0 },
  vitaminas: { a: 0, d3: 0, e: 0, b3: 0, b12: 0, b6: 0, b1: 0, b2: 0, b5: 0, b9: 0, colina: 0 },
  acidosGrasos: { o6: 0, o3: 0, pufa: 0, mufa: 0, sfa: 0 },
}); 

// ─── Componente Celda de Dato ─────────────────────────────────
const DataCell = ({ label, value, unit }: { label: string, value: number, unit: string }) => (
  <div className="flex justify-between items-center py-1 border-b border-neutral-800/50 last:border-0">
    <span className="text-xs text-neutral-400">{label}</span>
    <span className="text-sm font-mono text-[#FFFF00]">{value.toFixed(1)} <span className="text-[10px] text-neutral-500">{unit}</span></span>
  </div>
);
const Badge = ({ estado }: { estado: string }) => {
  const cls =
    estado === "Aprobado"
      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
      : estado === "Rechazado"
      ? "bg-red-500/10 text-red-400 border border-red-500/20"
      : "bg-orange-500/10 text-orange-400 border border-orange-500/20";
  return (
    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${cls}`}>
      {estado}
    </span>
  );
};
const inputCls = "w-full px-3 py-2 bg-neutral-950 border border-neutral-700 rounded-lg text-sm font-mono text-white outline-none focus:border-[#FFFF00] transition-colors";

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div>
      <p className="text-[9px] font-bold font-mono uppercase tracking-widest text-neutral-500 mb-3 pb-2 border-b border-neutral-800">{title}</p>
      {children}
    </div>
  );

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">{label}</label>
      {children}
    </div>
  );
export default function MateriaPrima() {
  const [lotes, setLotes] = useState<Lote[]>(dbMaterias as Lote[]);
  const [selectedId, setSelectedId] = useState<string | null>(dbMaterias[0].id);
  const [search, setSearch] = useState("");
  const [filtroEstado, setFiltroEstado] = useState<string>("Todos");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [idCounter, setIdCounter] = useState(4);
  const [form, setForm] = useState<{
    nombre: string; tipo: string; cantidad: string; perfil: Perfil;
  }>({ nombre: "", tipo: "Carnes con hueso", cantidad: "", perfil: perfilVacio() });

  const selectedLote = lotes.find(l => l.id === selectedId) ?? null;

  const TIPOS = ["Carnes con hueso", "Vísceras", "Pescados", "Fibras/Vegetales", "Suplementos", "Otros"];

  const lotesFiltrados = lotes.filter(l => {
    const matchEstado = filtroEstado === "Todos" || l.estado === filtroEstado;
    const q = search.toLowerCase();
    const matchSearch = !q || l.nombre.toLowerCase().includes(q) || l.tipo.toLowerCase().includes(q) || l.id.toLowerCase().includes(q);
    return matchEstado && matchSearch;
  });

  const conteo = {
    Todos: lotes.length,
    Aprobado: lotes.filter(l => l.estado === "Aprobado").length,
    Pendiente: lotes.filter(l => l.estado === "Pendiente").length,
    Rechazado: lotes.filter(l => l.estado === "Rechazado").length,
  };
  const openFormNuevo = () => {
    setEditingId(null);
    setForm({ nombre: "", tipo: "Carnes con hueso", cantidad: "", perfil: perfilVacio() });
    setShowForm(true);
  };

  const openFormEditar = (lote: Lote) => {
    setEditingId(lote.id);
    setForm({ nombre: lote.nombre, tipo: lote.tipo, cantidad: String(lote.cantidad), perfil: lote.perfil });
    setShowForm(true);
  };

  const closeForm = () => { setShowForm(false); setEditingId(null); };
  const sectionCls = "text-[9px] font-bold font-mono uppercase tracking-widest text-neutral-500 mb-3 pb-2 border-b border-neutral-800";
  const setField = (key: string, value: string) =>
    setForm(f => ({ ...f, [key]: value }));

  const setPerfil = (section: keyof Perfil, key: string, value: string) =>
    setForm(f => ({
      ...f,
      perfil: { ...f.perfil, [section]: { ...f.perfil[section], [key]: parseFloat(value) || 0 } },
    }));

  const saveIngredient = () => {
    if (!form.nombre.trim()) return;
    if (editingId) {
      setLotes(prev => prev.map(l => l.id === editingId
        ? { ...l, nombre: form.nombre, tipo: form.tipo, cantidad: Number(form.cantidad) || 0, perfil: form.perfil }
        : l
      ));
    } else {
      const newId = `MP-${String(idCounter).padStart(3, "0")}`;
      setIdCounter(c => c + 1);
      setLotes(prev => [...prev, {
        id: newId, nombre: form.nombre, tipo: form.tipo,
        cantidad: Number(form.cantidad) || 0, estado: "Pendiente", perfil: form.perfil,
      }]);
      setSelectedId(newId);
    }
    closeForm();
  };

  const aprobarLote = () => {
    if (!selectedId) return;
    setLotes(prev => prev.map(l => l.id === selectedId ? { ...l, estado: "Aprobado" } : l));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar Filtros */}
        <aside className="w-64 bg-black border-r border-neutral-800 p-4 overflow-y-auto">
          <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4">Filtros</h2>
          <div className="space-y-4">

            {/* Buscador */}
            <input
              type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar material..."
              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-md text-sm text-white placeholder:text-neutral-600 focus:border-[#FFFF00] outline-none"
            />

            {/* Chips de filtro */}
            <div className="space-y-1">
              {(["Todos", "Aprobado", "Pendiente", "Rechazado"] as const).map(estado => (
                <button
                  key={estado}
                  onClick={() => setFiltroEstado(estado)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all border ${
                    filtroEstado === estado
                      ? "border-[#FFFF00] bg-neutral-900 text-white"
                      : "border-transparent text-neutral-500 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${
                    estado === "Aprobado" ? "bg-emerald-400" :
                    estado === "Pendiente" ? "bg-orange-400" :
                    estado === "Rechazado" ? "bg-red-400" : "bg-neutral-500"
                  }`} />
                  {estado}
                  <span className="ml-auto text-xs font-mono text-neutral-600">
                    {conteo[estado as keyof typeof conteo]}
                  </span>
                </button>
              ))}
            </div>

          </div>
        </aside>

        {/* Listado Central */}
        <section className="flex-1 bg-neutral-900 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">Base de Datos Clínica</h1>
              <p className="text-xs text-neutral-500 font-mono mt-1">— {lotesFiltrados.length} ingredientes</p>
            </div>
            <button
              onClick={openFormNuevo}
              className="bg-[#FFFF00] text-black font-bold py-2 px-4 rounded-xl text-sm hover:scale-105 transition-transform"
            >
              + Nuevo Ingrediente
            </button>
          </div>

          <div className="space-y-3">
            {lotesFiltrados.length === 0 && (
              <p className="text-center text-neutral-600 font-mono text-sm py-10">Sin resultados</p>
            )}
            {lotesFiltrados.map(lote => (
              <div
                key={lote.id}
                onClick={() => setSelectedId(lote.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedId === lote.id
                    ? "border-[#FFFF00] bg-neutral-800"
                    : "border-neutral-800 bg-black hover:border-neutral-600"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white">{lote.nombre}</h3>
                    <p className="text-xs text-neutral-500 font-mono mt-1">{lote.id} · {lote.tipo} · {lote.cantidad} kg</p>
                  </div>
                  <Badge estado={lote.estado} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Panel Derecho: Matriz Nutricional Clínica */}
        <aside className="w-[600px] bg-black border-l border-neutral-800 overflow-y-auto">
          
          {/* ── MODO FORMULARIO ── */}
          {showForm ? (
            <div className="p-6 flex flex-col gap-6">
              
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-neutral-800">
                <h2 className="text-xl font-black text-white">
                  {editingId ? "Editar Ingrediente" : "Nuevo Ingrediente"}
                </h2>
                <button
                  onClick={closeForm}
                  className="text-neutral-500 hover:text-white text-lg transition"
                >
                  ✕
                </button>
              </div>

              {/* Identificación */}
              <div>
                <p className={sectionCls}>Identificación</p>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nombre">
                    <input value={form.nombre} onChange={e => setField("nombre", e.target.value)} className={inputCls} placeholder="Ej: Hígado de ternera" />
                  </Field>
                  <Field label="Tipo">
                    <select value={form.tipo} onChange={e => setField("tipo", e.target.value)} className={inputCls}>
                      {TIPOS.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field label="Stock (kg)">
                    <input type="number" value={form.cantidad} onChange={e => setField("cantidad", e.target.value)} className={inputCls} placeholder="0" />
                  </Field>
                </div>
              </div>

              {/* Macros */}
              <div>
                <p className={sectionCls}>Macronutrientes</p>
                <div className="grid grid-cols-3 gap-3">
                  {([ ["kcal","Kcal"], ["protein","Proteína %"], ["fat","Grasa %"], ["moisture","Humedad %"], ["ash","Cenizas %"], ["fiber","Fibra %"] ] as const).map(([k, label]) => (
                    <Field key={k} label={label}>
                      <input type="number" value={form.perfil.macros[k]} onChange={e => setPerfil("macros", k, e.target.value)} className={inputCls} />
                    </Field>
                  ))}
                </div>
              </div>

              {/* Aminoácidos */}
              <div>
                <p className={sectionCls}>Aminoácidos (mg)</p>
                <div className="grid grid-cols-3 gap-3">
                  {([ ["lys","Lisina"], ["leu","Leucina"], ["arg","Arginina"], ["val","Valina"], ["thr","Treonina"], ["iso","Isoleucina"], ["phe","Fenilalanina"], ["met","Metionina"], ["his","Histidina"], ["trp","Triptófano"], ["tau","Taurina"] ] as const).map(([k, label]) => (
                    <Field key={k} label={label}>
                      <input type="number" value={form.perfil.aminoacidos[k]} onChange={e => setPerfil("aminoacidos", k, e.target.value)} className={inputCls} />
                    </Field>
                  ))}
                </div>
              </div>

              {/* Minerales */}
              <div>
                <p className={sectionCls}>Minerales (mg)</p>
                <div className="grid grid-cols-3 gap-3">
                  {([ ["ca","Calcio"], ["p","Fósforo"], ["fe","Hierro"], ["zn","Zinc"], ["k","Potasio"], ["na","Sodio"], ["mg","Magnesio"], ["cu","Cobre"] ] as const).map(([k, label]) => (
                    <Field key={k} label={label}>
                      <input type="number" value={form.perfil.minerales[k]} onChange={e => setPerfil("minerales", k, e.target.value)} className={inputCls} />
                    </Field>
                  ))}
                </div>
              </div>

              {/* Vitaminas */}
              <div>
                <p className={sectionCls}>Vitaminas</p>
                <div className="grid grid-cols-3 gap-3">
                  {([ ["a","Vit A (mg)"], ["d3","D3 (mcg)"], ["e","Vit E (mg)"], ["b3","B3 Niacina"], ["b12","B12 (mcg)"], ["b6","B6 (mg)"], ["b1","B1 Tiamina"], ["b9","B9 Folato"], ["colina","Colina"] ] as const).map(([k, label]) => (
                    <Field key={k} label={label}>
                      <input type="number" value={form.perfil.vitaminas[k]} onChange={e => setPerfil("vitaminas", k, e.target.value)} className={inputCls} />
                    </Field>
                  ))}
                </div>
              </div>

              {/* Ácidos Grasos */}
              <div>
                <p className={sectionCls}>Ácidos Grasos (g)</p>
                <div className="grid grid-cols-3 gap-3">
                  {([ ["o6","Omega-6"], ["o3","Omega-3"], ["pufa","PUFA"], ["mufa","MUFA"], ["sfa","SFA"] ] as const).map(([k, label]) => (
                    <Field key={k} label={label}>
                      <input type="number" value={form.perfil.acidosGrasos[k]} onChange={e => setPerfil("acidosGrasos", k, e.target.value)} className={inputCls} />
                    </Field>
                  ))}
                </div>
              </div>

              {/* Botones */}
              <div className="flex gap-3 pt-2 pb-8">
                <button onClick={closeForm} className="flex-1 py-3 rounded-xl border border-neutral-700 bg-neutral-900 text-neutral-400 font-bold hover:text-white transition">
                  Cancelar
                </button>
                <button onClick={saveIngredient} className="flex-[2] py-3 rounded-xl bg-[#FFFF00] text-black font-bold hover:bg-yellow-400 transition">
                  💾 Guardar Ingrediente
                </button>
              </div>

            </div>

          ) : (
          /* ── MODO PERFIL NUTRICIONAL ── */
            <div className="p-6 space-y-6 pb-8">
              {selectedLote ? (
                <>
                  <div className="pb-4 border-b border-neutral-800">
                    <div className="flex justify-between items-start">
                      <h2 className="text-xl font-black text-white mb-1">{selectedLote.nombre}</h2>
                      <Badge estado={selectedLote.estado} />
                    </div>
                    <div className="flex items-center gap-4 text-sm font-mono text-neutral-500">
                      <span>REF: {selectedLote.id}</span>
                      <span>STOCK: {selectedLote.cantidad} kg</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* MACROS */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Macros</h3>
                      <DataCell label="Calorías" value={selectedLote.perfil.macros.kcal} unit="kcal" />
                      <DataCell label="Proteína Bruta" value={selectedLote.perfil.macros.protein} unit="%" />
                      <DataCell label="Grasa Bruta" value={selectedLote.perfil.macros.fat} unit="%" />
                      <DataCell label="Humedad" value={selectedLote.perfil.macros.moisture} unit="%" />
                      <DataCell label="Cenizas" value={selectedLote.perfil.macros.ash} unit="%" />
                      <DataCell label="Fibra" value={selectedLote.perfil.macros.fiber} unit="%" />
                    </div>

                    {/* FATTY ACIDS */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Ácidos Grasos</h3>
                      <DataCell label="Omega-6" value={selectedLote.perfil.acidosGrasos.o6} unit="g" />
                      <DataCell label="Omega-3" value={selectedLote.perfil.acidosGrasos.o3} unit="g" />
                      <DataCell label="PUFA" value={selectedLote.perfil.acidosGrasos.pufa} unit="g" />
                      <DataCell label="MUFA" value={selectedLote.perfil.acidosGrasos.mufa} unit="g" />
                      <DataCell label="SFA" value={selectedLote.perfil.acidosGrasos.sfa} unit="g" />
                    </div>

                    {/* AMINO ACIDS */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 col-span-2">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Aminoácidos Esenciales (mg)</h3>
                      <div className="grid grid-cols-2 gap-x-6">
                        <div>
                          <DataCell label="Lisina" value={selectedLote.perfil.aminoacidos.lys} unit="mg" />
                          <DataCell label="Leucina" value={selectedLote.perfil.aminoacidos.leu} unit="mg" />
                          <DataCell label="Arginina" value={selectedLote.perfil.aminoacidos.arg} unit="mg" />
                          <DataCell label="Valina" value={selectedLote.perfil.aminoacidos.val} unit="mg" />
                          <DataCell label="Treonina" value={selectedLote.perfil.aminoacidos.thr} unit="mg" />
                          <DataCell label="Isoleucina" value={selectedLote.perfil.aminoacidos.iso} unit="mg" />
                        </div>
                        <div>
                          <DataCell label="Fenilalanina" value={selectedLote.perfil.aminoacidos.phe} unit="mg" />
                          <DataCell label="Metionina" value={selectedLote.perfil.aminoacidos.met} unit="mg" />
                          <DataCell label="Histidina" value={selectedLote.perfil.aminoacidos.his} unit="mg" />
                          <DataCell label="Triptófano" value={selectedLote.perfil.aminoacidos.trp} unit="mg" />
                          <DataCell label="Taurina" value={selectedLote.perfil.aminoacidos.tau} unit="mg" />
                        </div>
                      </div>
                    </div>

                    {/* MINERALS */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Minerales (mg)</h3>
                      <DataCell label="Calcio" value={selectedLote.perfil.minerales.ca} unit="mg" />
                      <DataCell label="Fósforo" value={selectedLote.perfil.minerales.p} unit="mg" />
                      <DataCell label="Hierro" value={selectedLote.perfil.minerales.fe} unit="mg" />
                      <DataCell label="Zinc" value={selectedLote.perfil.minerales.zn} unit="mg" />
                      <DataCell label="Potasio" value={selectedLote.perfil.minerales.k} unit="mg" />
                      <DataCell label="Sodio" value={selectedLote.perfil.minerales.na} unit="mg" />
                      <DataCell label="Magnesio" value={selectedLote.perfil.minerales.mg} unit="mg" />
                      <DataCell label="Cobre" value={selectedLote.perfil.minerales.cu} unit="mg" />
                    </div>

                    {/* VITAMINS */}
                    <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Vitaminas</h3>
                      <DataCell label="Vitamina A" value={selectedLote.perfil.vitaminas.a} unit="mg" />
                      <DataCell label="Vitamina D3" value={selectedLote.perfil.vitaminas.d3} unit="mcg" />
                      <DataCell label="Vitamina E" value={selectedLote.perfil.vitaminas.e} unit="mg" />
                      <DataCell label="B3 Niacina" value={selectedLote.perfil.vitaminas.b3} unit="mg" />
                      <DataCell label="B12" value={selectedLote.perfil.vitaminas.b12} unit="mcg" />
                      <DataCell label="B6" value={selectedLote.perfil.vitaminas.b6} unit="mg" />
                      <DataCell label="B1 Tiamina" value={selectedLote.perfil.vitaminas.b1} unit="mg" />
                      <DataCell label="B9 Folato" value={selectedLote.perfil.vitaminas.b9} unit="mcg" />
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="pt-4 flex gap-2">
                    <button
                      onClick={() => openFormEditar(selectedLote)}
                      className="flex-1 bg-neutral-800 text-white font-bold py-3 rounded-xl border border-neutral-700 hover:bg-neutral-700 transition"
                    >
                      ✏ Editar Perfil
                    </button>
                    <button
                      onClick={aprobarLote}
                      disabled={selectedLote.estado === "Aprobado"}
                      className="flex-1 bg-[#FFFF00] text-black font-bold py-3 rounded-xl hover:bg-yellow-400 transition disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      {selectedLote.estado === "Aprobado" ? "✓ Ya Aprobado" : "✓ Aprobar Lote"}
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-20">
                  <span className="text-4xl opacity-20">⬡</span>
                  <p className="text-neutral-600 font-mono text-sm">Selecciona un ingrediente<br/>para ver su perfil</p>
                </div>
              )}
            </div>
          )}
        </aside>
        

      </div>

    </div>
  );
}