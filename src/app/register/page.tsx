'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    
    if (!acceptTerms) {
      alert('Debes aceptar los términos y condiciones');
      return;
    }

    // Aquí iría la lógica de registro (por ahora solo log)
    console.log({ name, email, password, acceptTerms });
    alert('¡Registro exitoso! Bienvenido a FIFA 2026 🎉');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo / Título */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-fifa-green to-fifa-yellow flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-gray-900">⚽</span>
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-fifa-blue via-fifa-purple to-fifa-green bg-clip-text text-zinc-900">
            Crea tu cuenta
          </h1>
          <p className="text-gray-600 font-medium mt-2">Únete a la comunidad FIFA 2026</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="space-y-5">
            {/* Nombre */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fifa-green focus:border-transparent transition-all duration-200"
                placeholder="Juan Pérez"
              />
            </div>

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
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fifa-purple focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
              />
            </div>

            {/* Confirmar contraseña */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-fifa-purple focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
              />
            </div>

            {/* Términos y condiciones */}
            <div className="flex items-start">
              <input
                id="terms"
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                required
                className="h-4 w-4 text-fifa-blue focus:ring-fifa-purple border-gray-300 rounded mt-1"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                Acepto los{' '}
                <Link href="/terminos" className="text-fifa-blue hover:text-fifa-purple font-medium">
                  términos y condiciones
                </Link>{' '}
                y la{' '}
                <Link href="/privacidad" className="text-fifa-blue hover:text-fifa-purple font-medium">
                  política de privacidad
                </Link>
                .
              </label>
            </div>

            {/* Botón de registro */}
            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-fifa-green to-fifa-yellow text-gray-900 font-bold rounded-xl hover:from-green-500 hover:to-green-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border-2 border-fifa-green"
            >
              Crear cuenta
            </button>
          </div>
        </form>

        {/* Enlace a inicio de sesión */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold text-fifa-blue hover:text-fifa-purple transition-colors">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}