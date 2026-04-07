export default function ConfirmDialog() {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-2">¿Confirmar acción?</h3>
                <p className="text-neutral-400 text-sm mb-8">
                    Vas a modificar el estado de este regstro en la base de datos de NUTRICIONE. Esta acción quedaŕa trazada.
                </p>
                <div className="flex justify-end gap-3">
                    <button className="px-4 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 rounded-xl transition-colors">
                        Cancelar
                    </button>
                    <button className="px-4 py-2.5 text-sm font-extrabled text-black bg-[#FFFF00] hover:bg-[#e6e600] rounded-xl transition-colors">
                        Sí, confirmar.
                    </button>
                </div>
            </div>
        </div>
    );
}