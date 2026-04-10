
"use client";

import Link from 'next/link';
import { useRouter } from "next/navigation";

export default function LoginPage() {
  
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 p-4">
      <div className="max-w-md w-full bg-black p-10 border border-neutral-800 rounded-2xl shadow-2xl shadow-[#FFFF00]/5">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-white tracking-tighter">
            NUTRICIONE
          </h1>
          <p className="text-neutral-400 mt-3 text-sm font-medium tracking-wide uppercase">
            Laboratory Core System
          </p>
          <p className="text-neutral-400 mt-3 text-sm font-medium tracking-wide uppercase">
            Inicio de Sesión
          </p>
          {/* Línea decorativa en amarillo puro #FFFF00 */}
          <div className="w-16 h-0.5 bg-[#FFFF00] mx-auto mt-4 rounded-full"></div>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Correo electrónico
            </label>
            <input 
              type="email" 
              // Foco del input con el color exacto
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl placeholder:text-neutral-600 focus:ring-2 focus:ring-[#FFFF00] focus:border-[#FFFF00] outline-none transition-all duration-200"
              placeholder="pablo.calzada@nutricione.com"
              defaultValue="pablo.calzada@nutricione.com" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Contraseña
            </label>
            <input 
              type="password" 
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl placeholder:text-neutral-600 focus:ring-2 focus:ring-[#FFFF00] focus:border-[#FFFF00] outline-none transition-all duration-200"
              placeholder="••••••••••••"
              defaultValue="contraseña_segura"
            />
          </div>

          <div className="pt-4">
            {/* BOTÓN PRINCIPAL: Fondo amarillo puro. Al pasar el ratón bajamos un poco la opacidad para el efecto hover */}
            <Link 
              href="/laboratory/dashboard"
              className="w-full block text-center bg-[#FFFF00] hover:bg-[#e6e600] text-black font-extrabold py-3.5 rounded-xl transition-colors duration-300 shadow-lg shadow-[#FFFF00]/20 transform hover:-translate-y-0.5"
            >
              Autenticar y Entrar
            </Link>
          </div>
          
          <div className="text-center mt-6">
            <button
              onClick={() => router.push("/laboratory/Register")}
              className="text-xs text-neutral-500 hover:text-[#FFFF00] transition-colors"
            >
              ¿No tienes cuenta? Regístrate
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}