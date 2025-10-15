'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
  const pathname = usePathname();
  
  const navItems = [
    { id: '/', label: 'Inicio', icon: '🏠' },
    { id: '/blog', label: 'Blog' },
    { id: '/soluciones', label: 'Soluciones' },
    { id: '/comunidad', label: 'Comunidad' },
    { id: '/recursos', label: 'Recursos' },
    { id: '/precios', label: 'Precios' },
    { id: '/contacto', label: 'Contacto' }
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo y navegación principal */}
          <div className="flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:shadow-md hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 ${
                  pathname === item.id
                    ? 'text-blue-600 bg-blue-50 shadow-sm'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <span className="flex items-center space-x-2">
                  {item.icon && <span>{item.icon}</span>}
                  <span>{item.label}</span>
                </span>
              </Link>
            ))}
          </div>

          {/* Botones de autenticación */}
          <div className="flex items-center space-x-3">
            <Link
              href="/login"
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-300 text-gray-900 font-semibold rounded-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border-2 border-yellow-500"
            >
              Registrarse
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}