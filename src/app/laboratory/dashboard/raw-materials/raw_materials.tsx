import Header from '../../../../components/shared/Header';

export default function MateriaPrima() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header personalizado */}
      <Header />

      {/* Contenido principal */}
      <div className="flex flex-1 overflow-hidden">

        {/* Filtros / Sidebar */}
        <aside className="w-64 bg-white p-4 border-r overflow-y-auto">
          <h2 className="font-semibold mb-4">Filtros</h2>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Buscar por nombre"
              className="w-full px-3 py-2 border rounded"
            />
            <select className="w-full px-3 py-2 border rounded">
              <option>Estado</option>
              <option>Pendiente</option>
              <option>Aprobado</option>
              <option>Rechazado</option>
            </select>
            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Aplicar
            </button>
          </div>
        </aside>

        {/* Listado de lotes */}
        <section className="flex-1 bg-gray-50 p-4 overflow-y-auto">
          <h2 className="font-semibold mb-4">Listado de Lotes</h2>
          <div className="space-y-2">
            <div className="bg-white p-3 rounded shadow hover:bg-gray-100 cursor-pointer flex justify-between items-center">
              <span>Lote #001 - Harina de Maíz</span>
              <span className="text-sm text-gray-500">Pendiente</span>
            </div>
            <div className="bg-white p-3 rounded shadow hover:bg-gray-100 cursor-pointer flex justify-between items-center">
              <span>Lote #002 - Avena</span>
              <span className="text-sm text-gray-500">Aprobado</span>
            </div>
          </div>
        </section>

        {/* Panel de detalle / edición */}
        <aside className="w-96 bg-white p-4 border-l overflow-y-auto">
          <h2 className="font-semibold mb-4">Detalle / Edición</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre del lote</label>
              <input
                type="text"
                className="mt-1 w-full px-3 py-2 border rounded"
                value="Lote #001 - Harina de Maíz"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Cantidad</label>
              <input
                type="number"
                className="mt-1 w-full px-3 py-2 border rounded"
                value={1000}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Estado</label>
              <select className="mt-1 w-full px-3 py-2 border rounded">
                <option>Pendiente</option>
                <option>Aprobado</option>
                <option>Rechazado</option>
              </select>
            </div>
            <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
              Guardar Cambios
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}