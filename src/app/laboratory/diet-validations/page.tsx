export default function DietValidationsPage() {
    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="fex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-white">Validación de Dietas</h1>
                <span className="px-3 py- bg-neutral-900 border border-neutral-800 rounded-lg text-sm text-neutral-400 font-mono">
                    Mostrando 12 pendientes
                </span>
            </div>

            {/* Grid de 3 Zonas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">

                {/* ZONA 1: Listado de dietas */}
                <div className="lg:col-span-3 bg-black border border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col">
                    <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                        1. Cola de Validación
                    </h2>
                    <div className="space-y-3 overflow-y-auto">
                         {/* Item Mock */}
                        <div className="p-4 bg-neutral-900/50 border border-[#FFFF00]/30 rounded-xl cursor-pointer hover:bg-neutral-900 transition-colors">
                            <div className="flex justify-between items-start mb-1">
                                <span className="text-white font-bold text-sm">Fórmula Adulto Pato </span>
                                <span className="w-2 h-2 rounded-full bg-[#FFFF00] mt-1.5 animate-pulse"></span>
                            </div>
                            <p className="text-xs text-neutral-500 font-mono">Ref: D-8472-A</p>
                        </div>
                        {/* Item Mock 2 */}
                        <div className="p-4 bg-transparent border border-neutral-800 rounded-xl cursor-pointer hover:bg-neutral-900 transition-colors">
                            <div className="flex justify-betweeen items-start mb-1">
                                <span className="text-neutral-300 font-bold text-sm">Cachorro Salmón CORE</span>
                            </div>
                            <p className="text-xs text-neutral-500 font-mono">Ref: D-8473-B</p>
                        </div>
                    </div>
                </div>
                
                {/* ZONA 2: Vista resumen nutricional */}
                <div className="lg:col-span-6 bg-black border border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col">
                    <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                        2. Resumen Nutricional
                    </h2>
                    <div className="flex-1 bg-neutral-900/30 rounded-xl border border-neutral-800/50 p-6">
                        <h3 className="text-lg font-extrabold text-[#FFFF00] mb-4">Fórmula Adulto Pato</h3>

                        {/* Tabla de Macros con orden estricto NUTRICIONE */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg_black p-3 rounded-lg border border-neutral-800">
                                <p className="text-xs text-neutral-500 uppercase">Calories (kcal)</p>
                                <p className="text-lg font-bold text-white">385.0</p>
                            </div>
                            <div className="bg-black p-3 rounded-lg border border-neutral-800">
                                <p className="text-xs text-neutral-500 uppercase"> Crude Protein (%)</p>
                                <p className="text-lg font-bold text-white">32.0</p>
                            </div>
                            <div className="bg-black p-3 rounded-lg border border-neutral-800">
                                <p className="text-xs text-neutral-500 uppercase">Crude Fat (%)</p>
                                <p className="text-lg font-bold text-white">16.5</p>
                            </div>
                            <div className="bg-black p-3 rounded-lg border border-neutral-800">
                                <p className="text-xs text-neutral-500 uppercase">Moisture (%)</p>
                                <p className="text-lg font-bold text-white">8.0</p>
                            </div>
                            <div className="bg-black p-3 rounded-lg border border-neutral-800">
                                <p className="text-xs text-neutral-500 uppercase">Ash (%)</p>
                                <p className="text-lg font-bold text-white">7.5</p>
                            </div>
                            <div className="bg-black p-3 rounded-lg border border-neutral-800">
                                <p className="text-xs text-neutral-500 uppercase">Fiber (%)</p>
                                <p className="text-lg font-bold text-white">3.5</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ZONA 3: Panel de revsión técnica */}
                <div className="lg:col-span-3 bg-black border border-neutral-800 rounded-2xl p-5 shadow-lg flex flex-col">
                    <h2 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">
                        3. Revisión Técnica
                    </h2>
                    <div className="flex-1 flex flex-col gap-4">
                        <div>
                            <label className="block text-xs font-bold text-neutral-500 uppercase mb-2">Anotaciones del formulador</label>
                            <textarea
                                className="w-full h-32 bg-neutral-900 border border-neutral-700 rounded-xl p-3 text-sm text-neutral-300 focus:outline-none focus:border-[#FFFF00] resize-none"
                                placeholder="Añadir comentarios sobre los niveles de Calcio/Fósforo..."
                            ></textarea>
                        </div>

                        <div className="mt-auto space-y-3">
                            <button className="w-full py-3 bg-[#FFFF00] hover:bg-[#e6e600] text-black font-extrabold rounded-xl transition-colors shadow-lg shadow-[#FFFF00]/10">
                                Aprobar Dieta
                            </button>
                           <button className="w-full py-3 bg-transparent border border-red-500 hover:bg-red-500/10 text-red-400 font-bold rounded-xl transition-colors">
                                Rechazar Fila
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}