"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard CORE', href: '/laboratory/dashboard', icon: '📊' },
    { name: 'Materias Primas', href: '/laboratory/raw-materials', icon: '🥩' },
    { name: 'Maquinaria', href: '/laboratory/machinery', icon: '⚙️' },
    { name: 'Validación de Dietas', href: '/laboratory/diet-validations', icon: '✅' },
    { name: 'Análisis Veterinario', href: '/laboratory/veterinary-analysis', icon: '🔬' },
  ];

  return (
    <aside className="w-64 bg-black border-r border-neutral-800 flex flex-col h-full shadow-2xl">
      <div className="p-6">
        <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-4 px-2">
          Módulos Principales
        </p>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold text-sm ${
                  isActive
                    ? 'bg-[#FFFF00]/10 text-[#FFFF00] border border-[#FFFF00]/30 shadow-[0_0_15px_rgba(255,255,0,0.05)]'
                    : 'text-neutral-400 border border-transparent hover:bg-neutral-900 hover:text-white'
                }`}
              >
                <span className="text-lg grayscale">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-neutral-800 bg-black">
         <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800 text-center shadow-inner">
            <p className="text-xs text-neutral-500 font-bold uppercase tracking-wide mb-2">Estado del Servidor</p>
            <div className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
                <span className="text-sm font-extrabold text-green-400 tracking-wide">Óptimo</span>
            </div>
         </div>
      </div>
    </aside>
  );
}