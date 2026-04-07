import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-black border-b border-neutral-800 h-16 flex items-center justify-between px-8 shadow-sm">
            <div className="flex items-center gap-4">
                <h2 className="text-lg font-bold text-white tracking-wide">
                    NUTRICIONE <span className="text-neutral-500 font-normal">| Panel de Control</span>
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FFFF00]/10 text-[##FFFF00] text-xs font-bold border border-[#FFFF00]/20">
                    CORE
                </span>
            </div>

            <div className="flex-items-center gap-6">
                <div className="text-right hidden md:block">
                    <p className="text-sm font-bold text-white"> </p>
                    <p className="text-xs text-neutral-400">Técnico de Laboratorio</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-900 border border-[#FFFF00]/50 rounded-full flex items-center justify-center text-[#FFFF00] font-bold text-sm">
                        PC
                    </div>
                    <Link href="/" className="text-sm text-neutral-400 hover-400 hover:text-red-500 font-medium ml-2 transition-colors">
                        Salir
                    </Link>
                </div>
            </div>
        </header>
    );
}