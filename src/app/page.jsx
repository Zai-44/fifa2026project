'use client';

import { useState } from 'react';
import NewsCarousel from './Components/ui/NewsCarousel';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-yellow-500 bg-clip-text text-transparent mb-8">
            FIFA 2026
          </h1>
          <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto">
            El Mundial más grande de la historia llega a América del Norte. 
            Únete a la fiesta del fútbol con 48 equipos y 16 estadios espectaculares.
          </p>
          
          {/* Botones principales */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/tienda"
              className="px-8 py-4 bg-gradient-to-r from-green-400 to-green-400 text-gray-900 font-bold text-lg rounded-xl hover:from-green-500 hover:to-green-500 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Tienda
            </Link>
            <Link
              href="/mapa"
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-500 text-white font-bold text-lg rounded-xl hover:from-orange-600 hover:to-orange-600 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Mapa
            </Link>
          </div>
        </div>
      </div>

      {/* Carrusel de Noticias */}
      <NewsCarousel />
    </div>
  );
}