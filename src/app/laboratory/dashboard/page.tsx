import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Dashboard Principal</h1>
        <button className="bg-[#FFFF00] text-black px-4 py-2 rounded-md font-bold text-sm hover:bg-yellow-400 transition-colors">
          + Nuevo Análisis
        </button>
      </div>

      {/* Banner de Bienvenida */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-neutral-400">
        Bienvenido al CORE del laboratorio. Aquí irán las métricas y los paneles resumen.
      </div>

      {/* Cuadrícula de Tarjetas de Módulos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* 1. Materia Prima (Marcos) */}
        <Link href="/laboratory/raw-materials" className="block p-6 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-600 transition-all hover:-translate-y-1 group">
          <div className="text-2xl mb-2 grayscale group-hover:grayscale-0 transition-all">🌾</div>
          <h2 className="text-lg font-bold text-white group-hover:text-[#FFFF00] transition-colors">Materia Prima</h2>
          <p className="text-sm text-neutral-500 mt-1">Gestión de lotes de insumos</p>
        </Link>

        {/* 2. Maquinaria (Marcos) */}
        <Link href="/laboratory/machinery" className="block p-6 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-600 transition-all hover:-translate-y-1 group">
          <div className="text-2xl mb-2 grayscale group-hover:grayscale-0 transition-all">⚙️</div>
          <h2 className="text-lg font-bold text-white group-hover:text-[#FFFF00] transition-colors">Maquinaria</h2>
          <p className="text-sm text-neutral-500 mt-1">Gestión de equipos industriales</p>
        </Link>

        {/* 3. Validación de Dietas (Tuyo) */}
        <Link href="/laboratory/diet-validations" className="block p-6 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-600 transition-all hover:-translate-y-1 group">
          <div className="text-2xl mb-2 grayscale group-hover:grayscale-0 transition-all">✅</div>
          <h2 className="text-lg font-bold text-white group-hover:text-[#FFFF00] transition-colors">Validación de Dietas</h2>
          <p className="text-sm text-neutral-500 mt-1">Revisión y aprobación de fórmulas CORE</p>
        </Link>

        {/* 4. Análisis Veterinario (Tuyo) */}
        <Link href="/laboratory/veterinary-analysis" className="block p-6 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-neutral-600 transition-all hover:-translate-y-1 group">
          <div className="text-2xl mb-2 grayscale group-hover:grayscale-0 transition-all">🔬</div>
          <h2 className="text-lg font-bold text-white group-hover:text-[#FFFF00] transition-colors">Análisis Veterinario</h2>
          <p className="text-sm text-neutral-500 mt-1">Perfiles clínicos y seguimiento de pacientes</p>
        </Link>

      </div>
    </div>
  );
}