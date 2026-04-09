"use client";
import React, { useState } from "react";

// ─── Tipos ────────────────────────────────────────────────────────────────────

type Estado = "Operativo" | "En Mantenimiento" | "Avería";

interface Equipo {
  id: string;
  nombre: string;
  tipo: string;
  estado: Estado;
  motivoAveria?: string; // 👈 NUEVO
  specs: {
    potencia: number;
    capacidad: number;
    eficiencia: number;
    horasUso: number;
    tempMotor: number;
    ultimaRevision: string;
    proximaRevision: string;
  };
}

type PanelMode = "ficha" | "mantenimiento" | "nuevo";

// ─── Mock data ────────────────────────────────────────────────────────────────

const dbMaquinaria: Equipo[] = [
  { id:"MQ-001", nombre:"Molino Harinero Industrial",        tipo:"Molienda",                    estado:"Operativo",
    specs:{ potencia:55.0,  capacidad:2500, eficiencia:98.5, horasUso:1450, tempMotor:65,  ultimaRevision:"15/03/2026", proximaRevision:"15/09/2026" } },
  {
    id:"MQ-003",
    nombre:"Secador Rotativo",
    tipo:"Secado térmico",
    estado:"Avería",
    motivoAveria:"Sobrecalentamiento crítico del motor (110°C). Posible fallo en sistema de ventilación.", // 👈
      specs:{ potencia:120.0, capacidad:1800, eficiencia:85.0, horasUso:3200, tempMotor:45,  ultimaRevision:"08/04/2026", proximaRevision:"10/04/2026" } },
  { id:"MQ-004", nombre:"Mezcladora de Paletas",             tipo:"Mezclado",                    estado:"Operativo",
    specs:{ potencia:30.0,  capacidad:1000, eficiencia:99.0, horasUso:850,  tempMotor:55,  ultimaRevision:"20/02/2026", proximaRevision:"20/08/2026" } },
  { id:"MQ-005", nombre:"Liofilizador de Proteína Animal",   tipo:"Liofilización",               estado:"Operativo",
    specs:{ potencia:18.0,  capacidad:120,  eficiencia:96.0, horasUso:630,  tempMotor:30,  ultimaRevision:"01/03/2026", proximaRevision:"01/09/2026" } },
  { id:"MQ-006", nombre:"Prensa en Frío de Aceites",         tipo:"Extracción lipídica",         estado:"Operativo",
    specs:{ potencia:7.5,   capacidad:80,   eficiencia:97.2, horasUso:410,  tempMotor:42,  ultimaRevision:"10/02/2026", proximaRevision:"10/08/2026" } },
  { id:"MQ-007", nombre:"Analizador Proximal NIRS",          tipo:"Análisis nutricional",        estado:"Operativo",
    specs:{ potencia:0.8,   capacidad:60,   eficiencia:99.8, horasUso:280,  tempMotor:35,  ultimaRevision:"05/04/2026", proximaRevision:"05/10/2026" } },
  { id:"MQ-008", nombre:"Reactor de Hidrólisis Enzimática",  tipo:"Biotransformación",           estado:"En Mantenimiento",
    specs:{ potencia:12.0,  capacidad:300,  eficiencia:78.0, horasUso:1920, tempMotor:58,  ultimaRevision:"07/04/2026", proximaRevision:"11/04/2026" } },
  { id:"MQ-009", nombre:"Tamizadora Vibratoria",             tipo:"Clasificación granulométrica",estado:"Operativo",
    specs:{ potencia:4.0,   capacidad:1500, eficiencia:99.1, horasUso:560,  tempMotor:40,  ultimaRevision:"22/01/2026", proximaRevision:"22/07/2026" } },
  { id:"MQ-010", nombre:"Microencapsuladora de Probióticos", tipo:"Encapsulación",               estado:"Operativo",
    specs:{ potencia:3.5,   capacidad:50,   eficiencia:94.5, horasUso:190,  tempMotor:38,  ultimaRevision:"14/03/2026", proximaRevision:"14/09/2026" } },
  {
    id:"MQ-011",
    nombre:"Cámara de Digestibilidad In Vitro",
    tipo:"Simulación digestiva",
    estado:"Avería",
    motivoAveria:"Error en sensores internos y pérdida de calibración en pH.", // 👈
   specs:{ potencia:2.2,   capacidad:24,   eficiencia:0.0,  horasUso:2750, tempMotor:90,  ultimaRevision:"15/12/2025", proximaRevision:"Urgente"    } },
  { id:"MQ-012", nombre:"Granuladora de Lecho Fluido",       tipo:"Granulación",                 estado:"Operativo",
    specs:{ potencia:22.0,  capacidad:400,  eficiencia:95.3, horasUso:970,  tempMotor:60,  ultimaRevision:"28/02/2026", proximaRevision:"28/08/2026" } },
  { id:"MQ-013", nombre:"Cromatógrafo HPLC de Vitaminas",    tipo:"Análisis cromatográfico",     estado:"Operativo",
    specs:{ potencia:1.2,   capacidad:40,   eficiencia:99.5, horasUso:145,  tempMotor:28,  ultimaRevision:"01/04/2026", proximaRevision:"01/10/2026" } },
  { id:"MQ-014", nombre:"Desecador de Lecho Estático",       tipo:"Secado suave",                estado:"En Mantenimiento",
    specs:{ potencia:9.0,   capacidad:600,  eficiencia:72.0, horasUso:1340, tempMotor:50,  ultimaRevision:"06/04/2026", proximaRevision:"12/04/2026" } },
  { id:"MQ-015", nombre:"Autoclave de Esterilización",       tipo:"Esterilización",              estado:"Operativo",
    specs:{ potencia:6.0,   capacidad:100,  eficiencia:98.0, horasUso:720,  tempMotor:44,  ultimaRevision:"17/03/2026", proximaRevision:"17/09/2026" } },
];

const TIPOS = [
  "Molienda","Extrusión","Secado térmico","Mezclado","Liofilización","Extracción lipídica",
  "Análisis nutricional","Biotransformación","Clasificación granulométrica","Encapsulación",
  "Simulación digestiva","Granulación","Análisis cromatográfico","Secado suave","Esterilización","Otro",
];

const TODAY = new Date().toLocaleDateString("es-ES", { day:"2-digit", month:"2-digit", year:"numeric" });

// ─── Estilos de estado ────────────────────────────────────────────────────────

const BADGE: Record<Estado, string> = {
  "Operativo":        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  "En Mantenimiento": "bg-orange-500/10  text-orange-400  border border-orange-500/20",
  "Avería":           "bg-red-500/10     text-red-400     border border-red-500/20",
};
const TAG: Record<Estado, string> = {
  "Operativo":        "bg-emerald-500/20 text-emerald-400",
  "En Mantenimiento": "bg-orange-500/20  text-orange-400",
  "Avería":           "bg-red-500/20     text-red-400",
};
const BTN_ESTADO: Record<Estado, string> = {
  "Operativo":        "bg-emerald-500 border-emerald-500 text-black",
  "En Mantenimiento": "bg-orange-500  border-orange-500  text-black",
  "Avería":           "bg-red-500     border-red-500     text-white",
};

// ─── Primitivos de formulario ─────────────────────────────────────────────────

const FL = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{label}</label>
    {children}
  </div>
);

const baseInput = "w-full px-3 py-2.5 bg-neutral-900 border border-neutral-700 rounded-xl text-sm text-white placeholder:text-neutral-600 focus:border-[#FFFF00] outline-none font-mono";

const FInput   = (p: React.InputHTMLAttributes<HTMLInputElement>)       => <input    {...p} className={baseInput} />;
const FSelect  = ({ children, ...p }: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) =>
  <select {...p} className={baseInput}>{children}</select>;
const FTextarea = (p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) =>
  <textarea {...p} className={`${baseInput} resize-none`} />;

// ─── DataCell ─────────────────────────────────────────────────────────────────

const DataCell = ({ label, value, unit, alert = false }: {
  label: string; value: string | number; unit: string; alert?: boolean;
}) => (
  <div className="flex justify-between items-center py-1.5 border-b border-neutral-800/50 last:border-0">
    <span className="text-xs text-neutral-400">{label}</span>
    <span className={`text-sm font-mono ${alert ? "text-red-400 font-bold" : "text-[#FFFF00]"}`}>
      {value} <span className={`text-[10px] ${alert ? "text-red-500/70" : "text-neutral-500"}`}>{unit}</span>
    </span>
  </div>
);

// ─── Selector de estado (reutilizable) ───────────────────────────────────────

const EstadoSelector = ({ value, onChange }: { value: Estado; onChange: (e: Estado) => void }) => (
  <div className="grid grid-cols-3 gap-2">
    {(["Operativo","En Mantenimiento","Avería"] as Estado[]).map(est => (
      <button key={est} type="button" onClick={() => onChange(est)}
        className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition-all text-center leading-tight ${
          value === est ? BTN_ESTADO[est] : "bg-neutral-900 border-neutral-700 text-neutral-400 hover:border-neutral-500"
        }`}>
        {est}
      </button>
    ))}
  </div>
);

// ─── Panel: Ficha Técnica ─────────────────────────────────────────────────────

function FichaTecnica({ equipo, onMantenimiento, onParada }: { equipo: Equipo; onMantenimiento: () => void, onParada: () => void; }) {
  return (
    <div className="space-y-6 pb-8">
      <div className="pb-4 border-b border-neutral-800">
        <h2 className="text-xl font-black text-white mb-1">{equipo.nombre}</h2>
        <p className="text-xs text-neutral-500 font-mono mb-2">{equipo.tipo}</p>
        <div className="flex items-center gap-3 font-mono text-sm text-neutral-500">
          <span>REF: {equipo.id}</span>
          <span className={`px-2 py-0.5 rounded text-xs font-bold ${TAG[equipo.estado]}`}>
            {equipo.estado.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Rendimiento Actual</h3>
          <DataCell label="Eficiencia (OEE)" value={equipo.specs.eficiencia} unit="%"    alert={equipo.specs.eficiencia < 90} />
          <DataCell label="Capacidad Prod."  value={equipo.specs.capacidad}  unit="kg/h" />
          <DataCell label="Temp. Motor"      value={equipo.specs.tempMotor}  unit="°C"   alert={equipo.specs.tempMotor > 85} />
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Especificaciones</h3>
          <DataCell label="Potencia Nominal" value={equipo.specs.potencia}  unit="kW" />
          <DataCell label="Tensión"          value="400"                    unit="V (Trifásico)" />
          <DataCell label="Horas de Uso"     value={equipo.specs.horasUso}  unit="h" />
        </div>
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 col-span-2">
          <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">Plan de Mantenimiento</h3>
          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <DataCell label="Última Revisión"  value={equipo.specs.ultimaRevision}  unit="" />
              <DataCell label="Próxima Revisión" value={equipo.specs.proximaRevision} unit="" alert={equipo.estado === "Avería"} />
            </div>
            <div>
              <DataCell label="Estado de Filtros" value={equipo.estado === "Operativo" ? "Óptimo" : "Requiere Cambio"} unit="" alert={equipo.estado !== "Operativo"} />
              <DataCell label="Lubricación"        value="Revisado" unit="" />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 flex gap-2">
        <button className="flex-1 bg-neutral-800 text-white font-bold py-3 rounded-xl border border-neutral-700 hover:bg-neutral-700 transition text-sm">
          Ver Manual Técnico
        </button>
          {equipo.estado === "Operativo" ? (
            <button
              onClick={onParada}
              className="flex-1 bg-red-500/10 text-red-500 border border-red-500/50 font-bold py-3 rounded-xl hover:bg-red-500 hover:text-white transition text-sm"
            >
              Parada de Emergencia
            </button>
          ) : (
          <button onClick={onMantenimiento}
            className="flex-1 bg-[#FFFF00] text-black font-bold py-3 rounded-xl hover:bg-yellow-400 transition text-sm">
            Registrar Mantenimiento
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Panel: Registrar Mantenimiento ──────────────────────────────────────────

interface MantForm {
  nuevoEstado: Estado;
  tecnico: string;
  tipoIntervencion: string;
  descripcion: string;
  proximaRevision: string;
  horasParada: string;
}

function PanelMantenimiento({ equipo, onGuardar, onCancelar }: {
  equipo: Equipo;
  onGuardar: (id: string, estado: Estado, form: MantForm) => void;
  onCancelar: () => void;
}) {
  const [form, setForm] = useState<MantForm>({
    nuevoEstado: "Operativo", tecnico: "", tipoIntervencion: "Preventivo",
    descripcion: "", proximaRevision: "", horasParada: "",
  });
  const set = (k: keyof MantForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(p => ({ ...p, [k]: e.target.value }));

  const canSave = !!form.tecnico.trim() && !!form.descripcion.trim() && !!form.proximaRevision;

  return (
    <div className="space-y-6 pb-8">
      <div className="pb-4 border-b border-neutral-800 flex items-start justify-between">
        <div>
          <h2 className="text-xl font-black text-white mb-1">Registrar Mantenimiento</h2>
          <p className="text-xs text-neutral-500 font-mono">{equipo.id} · {equipo.nombre}</p>
          <span className={`inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${BADGE[equipo.estado]}`}>
            Estado actual: {equipo.estado}
          </span>
        </div>
        <button onClick={onCancelar} className="text-neutral-500 hover:text-white transition text-2xl leading-none mt-1">×</button>
      </div>

      {/* Nuevo estado */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 space-y-3">
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Nuevo estado tras intervención</p>
        <EstadoSelector value={form.nuevoEstado} onChange={v => setForm(p => ({ ...p, nuevoEstado: v }))} />
      </div>

      {/* Datos intervención */}
      <div className="space-y-4">
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Datos de la intervención</p>
        <FL label="Técnico responsable *">
          <FInput value={form.tecnico} onChange={set("tecnico")} placeholder="Nombre del técnico…" />
        </FL>
        <FL label="Tipo de intervención">
          <FSelect value={form.tipoIntervencion} onChange={set("tipoIntervencion")}>
            <option>Preventivo</option>
            <option>Correctivo</option>
            <option>Predictivo</option>
            <option>Emergencia</option>
          </FSelect>
        </FL>
        <FL label="Descripción del trabajo realizado *">
          <FTextarea rows={4} value={form.descripcion} onChange={set("descripcion")}
            placeholder="Tareas realizadas, piezas cambiadas, ajustes efectuados…" />
        </FL>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Próxima revisión *">
            <FInput type="date" value={form.proximaRevision} onChange={set("proximaRevision")} />
          </FL>
          <FL label="Horas de parada">
            <FInput type="number" min={0} value={form.horasParada} onChange={set("horasParada")} placeholder="0" />
          </FL>
        </div>
        <p className="text-[10px] text-neutral-600 font-mono">Fecha de registro: {TODAY}</p>
      </div>

      <div className="flex gap-2 pt-2">
        <button onClick={onCancelar}
          className="flex-1 bg-neutral-800 text-white font-bold py-3 rounded-xl border border-neutral-700 hover:bg-neutral-700 transition text-sm">
          Cancelar
        </button>
        <button onClick={() => canSave && onGuardar(equipo.id, form.nuevoEstado, form)} disabled={!canSave}
          className={`flex-1 font-bold py-3 rounded-xl transition text-sm ${canSave ? "bg-[#FFFF00] text-black hover:bg-yellow-400" : "bg-neutral-800 text-neutral-600 cursor-not-allowed border border-neutral-700"}`}>
          Guardar Registro
        </button>
      </div>
    </div>
  );
}

// ─── Panel: Nuevo Equipo ──────────────────────────────────────────────────────

interface NuevoForm {
  nombre: string; tipo: string; estado: Estado;
  potencia: string; capacidad: string; eficiencia: string;
  horasUso: string; tempMotor: string; proximaRevision: string;
}

function PanelNuevoEquipo({ nextId, onGuardar, onCancelar }: {
  nextId: string;
  onGuardar: (eq: Equipo) => void;
  onCancelar: () => void;
}) {
  const [form, setForm] = useState<NuevoForm>({
    nombre:"", tipo:TIPOS[0], estado:"Operativo",
    potencia:"", capacidad:"", eficiencia:"100", horasUso:"0", tempMotor:"", proximaRevision:"",
  });
  const set = (k: keyof NuevoForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm(p => ({ ...p, [k]: e.target.value }));

  const canSave = !!form.nombre.trim() && !!form.potencia && !!form.capacidad && !!form.proximaRevision;

  const handleSave = () => {
    if (!canSave) return;
    onGuardar({
      id: nextId, nombre: form.nombre, tipo: form.tipo, estado: form.estado,
      specs: {
        potencia:        parseFloat(form.potencia)   || 0,
        capacidad:       parseFloat(form.capacidad)  || 0,
        eficiencia:      parseFloat(form.eficiencia) || 100,
        horasUso:        parseFloat(form.horasUso)   || 0,
        tempMotor:       parseFloat(form.tempMotor)  || 0,
        ultimaRevision:  TODAY,
        proximaRevision: form.proximaRevision,
      },
    });
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="pb-4 border-b border-neutral-800 flex items-start justify-between">
        <div>
          <h2 className="text-xl font-black text-white mb-1">Nuevo Equipo</h2>
          <p className="text-xs text-neutral-500 font-mono">ID asignado: {nextId}</p>
        </div>
        <button onClick={onCancelar} className="text-neutral-500 hover:text-white transition text-2xl leading-none mt-1">×</button>
      </div>

      {/* Identificación */}
      <div className="space-y-4">
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Identificación</p>
        <FL label="Nombre del equipo *">
          <FInput value={form.nombre} onChange={set("nombre")} placeholder="ej. Centrífuga de Separación" />
        </FL>
        <FL label="Tipo / Proceso">
          <FSelect value={form.tipo} onChange={set("tipo")}>
            {TIPOS.map(t => <option key={t}>{t}</option>)}
          </FSelect>
        </FL>
        <FL label="Estado inicial">
          <EstadoSelector value={form.estado} onChange={v => setForm(p => ({ ...p, estado: v }))} />
        </FL>
      </div>

      {/* Especificaciones */}
      <div className="space-y-4">
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Especificaciones técnicas</p>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Potencia (kW) *">
            <FInput type="number" step="0.1" min={0} value={form.potencia}   onChange={set("potencia")}   placeholder="0.0" />
          </FL>
          <FL label="Capacidad (kg/h) *">
            <FInput type="number" step="1"   min={0} value={form.capacidad}  onChange={set("capacidad")}  placeholder="0" />
          </FL>
          <FL label="Eficiencia inicial (%)">
            <FInput type="number" step="0.1" min={0} max={100} value={form.eficiencia} onChange={set("eficiencia")} placeholder="100" />
          </FL>
          <FL label="Temp. motor (°C)">
            <FInput type="number" step="1"   min={0} value={form.tempMotor}  onChange={set("tempMotor")}  placeholder="0" />
          </FL>
        </div>
      </div>

      {/* Mantenimiento */}
      <div className="space-y-4">
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Mantenimiento</p>
        <div className="grid grid-cols-2 gap-3">
          <FL label="Fecha de alta (auto)">
            <div className="px-3 py-2.5 bg-neutral-800 border border-neutral-700 rounded-xl text-sm text-neutral-500 font-mono">{TODAY}</div>
          </FL>
          <FL label="Primera revisión *">
            <FInput type="date" value={form.proximaRevision} onChange={set("proximaRevision")} />
          </FL>
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button onClick={onCancelar}
          className="flex-1 bg-neutral-800 text-white font-bold py-3 rounded-xl border border-neutral-700 hover:bg-neutral-700 transition text-sm">
          Cancelar
        </button>
        <button onClick={handleSave} disabled={!canSave}
          className={`flex-1 font-bold py-3 rounded-xl transition text-sm ${canSave ? "bg-[#FFFF00] text-black hover:bg-yellow-400" : "bg-neutral-800 text-neutral-600 cursor-not-allowed border border-neutral-700"}`}>
          Registrar Equipo
        </button>
      </div>
    </div>
  );
}

// ─── Página principal ─────────────────────────────────────────────────────────

export default function MaquinariaPage() {
  const [equipos, setEquipos]               = useState<Equipo[]>(dbMaquinaria);
  const [selectedEquipo, setSelectedEquipo] = useState<Equipo>(dbMaquinaria[0]);
  const [panelMode, setPanelMode]           = useState<PanelMode>("ficha");
  const [search, setSearch]                 = useState("");
  const [estadoFiltro, setEstadoFiltro]     = useState("Todos");
  const [motivoInput, setMotivoInput] = useState("");

  const filtered = equipos.filter(e => {
    const matchQ = e.nombre.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase());
    const matchE = estadoFiltro === "Todos" || e.estado === estadoFiltro;
    return matchQ && matchE;
  });

  const nextId = `MQ-${String(equipos.length + 1).padStart(3, "0")}`;

  const handleSelect = (eq: Equipo) => { setSelectedEquipo(eq); setPanelMode("ficha"); };

  const handleGuardarMant = (id: string, estado: Estado, form: MantForm) => {
    setEquipos(prev => prev.map(e => e.id === id
      ? { ...e, estado, specs: { ...e.specs, ultimaRevision: TODAY, proximaRevision: form.proximaRevision || e.specs.proximaRevision } }
      : e
    ));
    setSelectedEquipo(prev => ({ ...prev, estado, specs: { ...prev.specs, ultimaRevision: TODAY, proximaRevision: form.proximaRevision || prev.specs.proximaRevision } }));
    setPanelMode("ficha");
  };

  const handleGuardarNuevo = (eq: Equipo) => {
    setEquipos(prev => [...prev, eq]);
    setSelectedEquipo(eq);
    setPanelMode("ficha");
  };

  const nOp   = equipos.filter(e => e.estado === "Operativo").length;
  const nMant = equipos.filter(e => e.estado === "En Mantenimiento").length;
  const nAv   = equipos.filter(e => e.estado === "Avería").length;
  
  
  const handleParadaEmergencia = () => {
    if (!selectedEquipo) return;

    const motivoFinal =
      motivoInput.trim() || "Parada manual de emergencia sin detalle";

    setEquipos(prev =>
      prev.map(e =>
        e.id === selectedEquipo.id
          ? { ...e, estado: "Avería", motivoAveria: motivoFinal }
          : e
      )
    );

    setSelectedEquipo(prev =>
      prev
        ? { ...prev, estado: "Avería", motivoAveria: motivoFinal }
        : prev
    );

    setMotivoInput("");
  };
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">

        {/* ── Col 1: Filtros ── */}
        <aside className="w-64 bg-black border-r border-neutral-800 p-4 overflow-y-auto flex-shrink-0">
          <h2 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-4">Filtros</h2>
          <div className="space-y-3">
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar equipo…"
              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-xl text-sm text-white placeholder:text-neutral-600 focus:border-[#FFFF00] outline-none" />
            <select value={estadoFiltro} onChange={e => setEstadoFiltro(e.target.value)}
              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-700 rounded-xl text-sm text-white outline-none focus:border-[#FFFF00]">
              <option value="Todos">Todos los estados</option>
              <option>Operativo</option>
              <option>En Mantenimiento</option>
              <option>Avería</option>
            </select>
          </div>

          <div className="mt-6 space-y-2">
            <p className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest mb-3">Resumen</p>
            {[
              { label:"Operativos",    value:nOp,   color:"text-emerald-400" },
              { label:"Mantenimiento", value:nMant, color:"text-orange-400"  },
              { label:"Avería",        value:nAv,   color:"text-red-400"     },
            ].map(k => (
              <div key={k.label} className="flex items-center justify-between">
                <span className="text-xs text-neutral-500">{k.label}</span>
                <span className={`text-sm font-black font-mono ${k.color}`}>{k.value}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-500">Total</span>
              <span className="text-sm font-black font-mono text-white">{equipos.length}</span>
            </div>
          </div>
        </aside>

        {/* ── Col 2: Listado ── */}
        <section className="flex-1 bg-neutral-900 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">Parque de Maquinaria</h1>
              <p className="text-xs text-neutral-500 font-mono mt-0.5">I+D · Dietas naturales para animales de compañía</p>
            </div>
            <button onClick={() => setPanelMode("nuevo")}
              className="bg-[#FFFF00] text-black font-bold py-2 px-4 rounded-xl text-sm hover:bg-yellow-400 transition">
              + Añadir Equipo
            </button>
          </div>

          {filtered.length === 0 && (
            <p className="text-neutral-600 font-mono text-sm text-center py-12">Sin equipos que coincidan</p>
          )}
          <div className="space-y-2">
            {filtered.map(equipo => (
              <div key={equipo.id} onClick={() => handleSelect(equipo)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedEquipo?.id === equipo.id && panelMode === "ficha"
                    ? "border-[#FFFF00] bg-neutral-800"
                    : "border-neutral-800 bg-black hover:border-neutral-600"
                }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-sm">{equipo.nombre}</h3>
                    <p className="text-[10px] text-neutral-500 font-mono mt-0.5">{equipo.id} · {equipo.tipo}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex-shrink-0 ml-3 ${BADGE[equipo.estado]}`}>
                    {equipo.estado}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

       {/* ── Col 3: Panel derecho ── */}
        <aside className="w-[560px] bg-black border-l border-neutral-800 p-6 overflow-y-auto flex-shrink-0">

          {/* ── HEADER DEL PANEL ── */}
          {selectedEquipo && (
            <div className="mb-6 pb-4 border-b border-neutral-800">
              <h2 className="text-lg font-bold text-white tracking-wide">
                {selectedEquipo.nombre}
              </h2>
              <p className="text-xs text-neutral-400 uppercase tracking-widest">
                {selectedEquipo.tipo}
              </p>

              {/* Estado */}
              <span
                className={`inline-block mt-3 px-3 py-1 text-xs rounded-full font-semibold ${
                  selectedEquipo.estado === "Operativo"
                    ? "bg-green-500/10 text-green-400 border border-green-500/30"
                    : selectedEquipo.estado === "Avería"
                    ? "bg-red-500/10 text-red-400 border border-red-500/30"
                    : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"
                }`}
              >
                {selectedEquipo.estado}
              </span>
            </div>
          )}

          {/* ── CONTENIDO DINÁMICO ── */}
          {panelMode === "ficha" && selectedEquipo && (
            <div className="space-y-6">

              {/* ⚠️ MOTIVO DE AVERÍA */}
              {selectedEquipo.estado === "Avería" && (
                <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">
                    Motivo de la avería
                  </h3>
                  <p className="text-sm text-red-300 font-mono leading-relaxed">
                    {selectedEquipo.motivoAveria || "No especificado"}
                  </p>
                </div>
              )}

              {/* 📊 INFO TÉCNICA RÁPIDA */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                  <p className="text-xs text-neutral-400">Potencia</p>
                  <p className="text-white font-bold">{selectedEquipo.specs.potencia} kW</p>
                </div>
                <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                  <p className="text-xs text-neutral-400">Capacidad</p>
                  <p className="text-white font-bold">{selectedEquipo.specs.capacidad}</p>
                </div>
                <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                  <p className="text-xs text-neutral-400">Eficiencia</p>
                  <p className="text-white font-bold">{selectedEquipo.specs.eficiencia}%</p>
                </div>
                <div className="bg-neutral-900 p-3 rounded-xl border border-neutral-800">
                  <p className="text-xs text-neutral-400">Horas uso</p>
                  <p className="text-white font-bold">{selectedEquipo.specs.horasUso}h</p>
                </div>
              </div>

              {/* 🔧 ACCIONES */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setPanelMode("mantenimiento")}
                  className="flex-1 bg-blue-500/10 text-blue-400 border border-blue-500/30 font-bold py-3 rounded-xl hover:bg-blue-500 hover:text-white transition text-sm"
                >
                  Mantenimiento
                </button>

                {selectedEquipo.estado === "Operativo" && (
                  <button
                    onClick={handleParadaEmergencia}
                    className="flex-1 bg-red-500/10 text-red-500 border border-red-500/50 font-bold py-3 rounded-xl hover:bg-red-500 hover:text-white transition text-sm"
                  >
                    Parada de Emergencia
                  </button>
                )}
              </div>
            </div>
          )}

          {panelMode === "mantenimiento" && (
            <PanelMantenimiento
              equipo={selectedEquipo}
              onGuardar={handleGuardarMant}
              onCancelar={() => setPanelMode("ficha")}
            />
          )}

          {panelMode === "nuevo" && (
            <PanelNuevoEquipo
              nextId={nextId}
              onGuardar={handleGuardarNuevo}
              onCancelar={() => setPanelMode("ficha")}
            />
          )}
        </aside>

      </div>
    </div>
  );
}