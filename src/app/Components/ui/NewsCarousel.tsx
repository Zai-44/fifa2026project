'use client';

import { useState } from 'react';

export default function NewsCarousel() {
  const newsItems = [
    {
      id: 1,
      title: "Anfitriones Confirmados para FIFA 2026",
      description: "México, Estados Unidos y Canadá listos para recibir al mundo del fútbol en el torneo más grande de la historia.",
      imagen: "/images/lugares.jpg"
    },
    {
      id: 2,
      title: "Nuevos Estadios Inaugurados",
      description: "Los 16 estadios oficiales ya están listos para albergar los partidos del Mundial 2026.",
      imagen: "/images/canada.jpg"
    },
    {
      id: 3,
      title: "Formato Expandido a 48 Equipos",
      description: "Por primera vez en la historia, 48 selecciones nacionales competirán por el trofeo mundial.",
      imagen: "/images/mexico.jpg"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % newsItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + newsItems.length) % newsItems.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Últimas Noticias FIFA 2026</h2>
      <div className="relative overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {newsItems.map((news) => (
            <div key={news.id} className="w-full flex-shrink-0">
              <img 
                src={news.imagen} 
                alt={news.title}
                className="w-full h-64 sm:h-80 object-cover"
                onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/800x400/324EFD/FFFFFF?text=${encodeURIComponent(news.title)}`;
                }}
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{news.title}</h3>
                <p className="text-gray-600">{news.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Botones de navegación del carrusel */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200"
        >
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all duration-200"
        >
          <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
        
        {/* Indicadores */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {newsItems.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}