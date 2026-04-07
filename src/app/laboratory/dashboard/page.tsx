export default function DashboardPage() {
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
    </div>
  );
}