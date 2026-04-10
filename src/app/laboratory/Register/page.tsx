"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    console.log("Registrando usuario:", form);

    // 👉 Simulación registro OK
    router.push("/laboratory/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 p-4">
      <div className="max-w-md w-full bg-black p-10 border border-neutral-800 rounded-2xl shadow-2xl shadow-[#FFFF00]/5">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-white tracking-tighter">
            NUTRICIONE
          </h1>

          <p className="text-neutral-400 mt-3 text-sm font-medium tracking-wide uppercase">
            Laboratory Core System
          </p>

          <p className="text-neutral-400 mt-3 text-sm font-medium tracking-wide uppercase">
            Registro de Usuario
          </p>

          <div className="w-16 h-0.5 bg-[#FFFF00] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Nombre completo
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Juan Pérez"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl placeholder:text-neutral-600 focus:ring-2 focus:ring-[#FFFF00] focus:border-[#FFFF00] outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="usuario@nutricione.com"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl placeholder:text-neutral-600 focus:ring-2 focus:ring-[#FFFF00] focus:border-[#FFFF00] outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••••••"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl placeholder:text-neutral-600 focus:ring-2 focus:ring-[#FFFF00] focus:border-[#FFFF00] outline-none transition-all duration-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Confirmar contraseña
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              placeholder="••••••••••••"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white rounded-xl placeholder:text-neutral-600 focus:ring-2 focus:ring-[#FFFF00] focus:border-[#FFFF00] outline-none transition-all duration-200"
            />
          </div>

          {/* BOTÓN */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-[#FFFF00] hover:bg-[#e6e600] text-black font-extrabold py-3.5 rounded-xl transition-colors duration-300 shadow-lg shadow-[#FFFF00]/20 transform hover:-translate-y-0.5"
            >
              Crear cuenta
            </button>
          </div>

          {/* VOLVER A LOGIN */}
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-xs text-neutral-500 hover:text-[#FFFF00] transition-colors"
            >
              ¿Ya tienes cuenta? Inicia sesión
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}