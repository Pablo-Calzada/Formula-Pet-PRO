interface DataTableProps<T> {
  columns: {
    header: string;
    accessor: keyof T;
    cell?: (row: T) => React.ReactNode;
  }[];
  data: T[];
  onRowClick?: (row: T) => void;
}

export default function DataTable<T>({ columns, data, onRowClick }: DataTableProps<T>) {
    return (
        <div className="bg-black border border-neutral-800 rounded-xl shadow-lg overflow-hidden">
            <table className="min-w-full divide-y divide-neutral-800">
                <thead className="bg-neutral-900">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-wider">Ref</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-wider">Nombre de Materia</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-wider">Estado</th>
                        <th className="px-6 py-4 text-right text-xs font-bold text-neutral-400 uppercase tracking-wider">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                    {/* Fila MOCK de ejemplo */}
                    <tr className="hover:bg-neutral-900/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500 font-mono">#MP-001</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-white">Pollo Fresco</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                                Aprobado
                            </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button className="text-[#FFFF00] hover:text-white transition-colors">Ver detalle</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}