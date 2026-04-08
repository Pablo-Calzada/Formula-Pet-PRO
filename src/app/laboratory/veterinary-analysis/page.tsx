export default function VeterinaryAnalysisPage() {
    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-white">Análisis Veterinario</h1>
                <button className="bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm border border-neutral-700">
                    + Nuevo Expediente
                </button>
            </div>

            {/* Grid de 3 Zonas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">

                {/* ZONA 1: Clientes / Mascotas */}
                <div className="lg:col-span-3 bg-black border border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col">
                    <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                        1. Expedientes Activos
                    </h2>

                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Buscar paciente..."
                            className="w-full bg-neutral-900 border border-neutral-700 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-[#FFFF00]"
                        />
                    </div>

                    <div className="space-y-2 overflow-y-auto">
                        {/* Pet Item */}
                        <div className="p-3 bg-neutral-900/50 border border-[#FFFF00]/30 rounded-lg cursor-pointer">
                            <p className="text-white font-bold text-sm">Kira (Golden Retriever)</p>
                            <p className="text-xs text-neutral-500">Propietario: Carlos Martínez</p>
                        </div>
                        <div className="p-3 bg-transparent hover:bg-neutral-900/50 border border-transparent rounded-lg cursor-pointer">
                            <p className="text-neutral-300 font-bold text-sm">Thor (Buldog Francés)</p>
                            <p className="text-xs text-neutral-500">Propietario: Ana Gómez</p>
                        </div>
                    </div>
                </div>

                {/* ZONA 2: Historial Clínico y Documentos */}
                <div className="lg:col-span-5 bg-black border border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col">
                    <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                        2. Historial Clínico: Kira
                    </h2>

                    <div className="flex-1 spacce-y-4">
                        <div className="bg-nuetral-900 p-4 rounded-xl border border-neutral-800">
                            <h4 className="text[#FFFF00] font-bold text-sm mb-1">Control de Peso</h4>
                            <p className="text-sm text-neutral-300">Valores renales ligeramente elevados. Necesidad de reducir carga de fósforo en dieta.</p>
                            <button className="mt-2 text-xs font-bold text-blue-400 hover:text-blue-300 underline">Ver documento PDF</button>
                        </div>

                        <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                            <h4 className="text-white font-bold text-sm mb-1">Control de Peso</h4>
                            <p className="text-sm text-neutral-300">Peso actual: 32kg. Objetivo: 29kg. Se requiere dieta hipocalórica.</p>
                        </div>
                    </div>
                </div>

                {/* ZONA 3: Panel de Informe / Recomendación */}
                <div className="lg:col-span-4 bg-black border border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col">
                    <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                        3. Dictamen de Laboratorio
                    </h2>

                    <div className="flex-1 flex flex-col gap-4">
                        <div>
                            <label className="block text-xs font-bold text-neutral-500 uppercase mb-2">Recomendación Nutricional</label>
                            <textarea 
                                className="w-full h-24 bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#FFFF00] resize-none"
                                placeholder="Escribir informe técnico para el cliente..."
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-neutral-500 uppercase mb-2">Dieta Asignada (Ref)</label>
                            <select className="w-full bg-neutral-900 border border-neutral-700 text-white text-sm rounded-xl px-3 py-3 focus_outline-none focus:border-[FFFF00]">
                                <option> Seleccionar fórmula base...</option>
                                <option>Weight Managment - Alta Fibra</option>
                            </select>
                        </div>

                        <div className="mt-auto pt-4 border-t border-neutral-800">
                            <button className="w-full py-3 bg-[#FFFF00] hover:bg-[#e6e600] text-black font-extrabold rounded-xl transition-colors shadow-lg shadow-[#FFFF00]/10">
                            Generar Informe y Validar
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}