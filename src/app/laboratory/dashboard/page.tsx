"use client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Dashboard Principal</h1>
        <button className="bg-[#FFFF00] hover:bg-[#e6e600] text-black font-bold py-2 px-4 rounded-lg transition-colors text-sm">
          + Nuevo Análisis
        </button>
      </div>

      <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 shadow-lg">
        <p className="text-neutral-400">
          Bienvenido al CORE del laboratorio. Aquí irán las métricas y los paneles resumen.
        </p>
      </div>

      {/* Accesos rápidos */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => router.push("/laboratory/dashboard/raw-materials")}
          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-600 text-white font-semibold py-6 px-6 rounded-2xl transition-colors text-left"
        >
          <span className="block text-2xl mb-2">🌾</span>
          <span className="block text-base">Materia Prima</span>
          <span className="block text-xs text-neutral-500 mt-1">Gestión de lotes de insumos</span>
        </button>

        <button
          onClick={() => router.push("/laboratory/dashboard/machinery")}
          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-600 text-white font-semibold py-6 px-6 rounded-2xl transition-colors text-left"
        >
          <span className="block text-2xl mb-2">⚙️</span>
          <span className="block text-base">Maquinaria</span>
          <span className="block text-xs text-neutral-500 mt-1">Gestión de equipos industriales</span>
        </button>
      </div>
    </div>
  );
}