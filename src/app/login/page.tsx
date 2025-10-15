'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Aquí iría la lógica de autenticación 
    console.log({ email, password, rememberMe });
    alert('¡Inicio de sesión exitoso! (Esta es una demo)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo / Título */}
        <div className="text-center mb-10">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-fifa-blue to-fifa-purple flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-white ">⚽</span>
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-fifa-blue via-fifa-purple to-fifa-yellow bg-clip-text text-zinc-900">
            FIFA 2026
          </h1>
          <p className="text-gray-600 font-medium mt-2">Inicia sesión para acceder a tu cuenta</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fifa-blue focus:border-transparent transition-all duration-200"
                placeholder="tu@email.com"
              />
            </div>

            {/* Contraseña */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Contraseña
                </label>
                <Link href="/recuperar" className="text-sm font-medium text-fifa-blue hover:text-fifa-purple transition-colors">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fifa-blue focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
              />
            </div>

            {/* Recordar sesión */}
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-fifa-blue focus:ring-fifa-purple border-gray-300 rounded"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                Recordar sesión
              </label>
            </div>

            {/* Botón de inicio de sesión */}
            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-fifa-blue to-fifa-purple text-black font-bold rounded-xl hover:from-green-600 hover:to-green-500 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Iniciar Sesión
            </button>
          </div>
        </form>

        {/* Enlace a registro */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            ¿No tienes cuenta?{' '}
            <Link href="/register" className="font-semibold text-fifa-green hover:text-fifa-yellow transition-colors">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}