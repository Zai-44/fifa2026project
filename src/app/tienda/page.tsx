'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { Producto, ProductoEnCarrito } from '@/types';

// Productos 
const productos: Producto[] = [
  {
    id: 1,
    nombre: "Balón Oficial FIFA 2026",
    precio: 149.99,
    imagen: "/images/balon.jpg",
    descripcion: "Balón oficial del Mundial 2026 con tecnología avanzada"
  },
  {
    id: 2,
    nombre: "Camiseta México 2026",
    precio: 89.99,
    imagen: "/images/camiseta-mexico.jpg",
    descripcion: "Camiseta oficial de la Selección Mexicana"
  },
  {
    id: 3,
    nombre: "Camiseta USA 2026",
    precio: 89.99,
    imagen: "/images/camiseta-usa.jpg",
    descripcion: "Camiseta oficial de la Selección de Estados Unidos"
  },
  {
    id: 4,
    nombre: "Camiseta Canadá 2026",
    precio: 89.99,
    imagen: "/images/camiseta-canada.jpg",
    descripcion: "Camiseta oficial de la Selección de Canadá"
  },
  {
    id: 5,
    nombre: "Gorra FIFA 2026",
    precio: 34.99,
    imagen: "/images/gorra.jpg",
    descripcion: "Gorra oficial con logo del Mundial 2026"
  },
  {
    id: 6,
    nombre: "Peluche Mascota 2026",
    precio: 29.99,
    imagen: "/images/peluche.jpg",
    descripcion: "Mascota oficial del Mundial en versión peluche"
  }
];

export default function TiendaPage() {
  const [carrito, setCarrito] = useState<ProductoEnCarrito[]>([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  useEffect(() => {
    const carritoGuardado = localStorage.getItem('carrito-fifa2026');
    if (carritoGuardado) {
      try {
        setCarrito(JSON.parse(carritoGuardado));
      } catch (e) {
        console.error('Error al cargar carrito:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito-fifa2026', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto: Producto) => {
    setCarrito(prev => {
      const existe = prev.find(item => item.id === producto.id);
      if (existe) {
        return prev.map(item =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarDelCarrito = (id: number) => {
    setCarrito(prev => prev.filter(item => item.id !== id));
  };

  const actualizarCantidad = (id: number, nuevaCantidad: number) => {
    if (nuevaCantidad < 1) return;
    setCarrito(prev =>
      prev.map(item =>
        item.id === id ? { ...item, cantidad: nuevaCantidad } : item
      )
    );
  };

  const totalCarrito = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
      {/* Header de la tienda */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-fifa-blue to-fifa-purple bg-clip-text text-zinc-950">
            Tienda FIFA 2026
          </h1>
          
          <button
            onClick={() => setMostrarCarrito(!mostrarCarrito)}
            className="relative bg-gradient-to-r from-fifa-green to-fifa-yellow text-gray-900 px-4 py-2 rounded-lg font-semibold hover:from-green-500 hover:to-yellow-400 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            🛒 Carrito ({carrito.reduce((acc, item) => acc + item.cantidad, 0)})
            {totalCarrito > 0 && (
              <span className="absolute -top-2 -right-2 bg-fifa-red text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                ${totalCarrito.toFixed(2)}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Grid de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {productos.map((producto) => (
            <div
              key={producto.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full"
            >
              {/* Contenedor de imagen con tamaño fijo y recorte */}
              <div className="h-90 w-full bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/400x400/324EFD/FFFFFF?text=${encodeURIComponent(producto.nombre)}`;
                  }}
                />
              </div>
              
              {/* Contenido */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{producto.nombre}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">{producto.descripcion}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-2xl font-bold text-fifa-blue">
                    ${producto.precio.toFixed(2)}
                  </span>
                  <button
                    onClick={() => agregarAlCarrito(producto)}
                    className="bg-gradient-to-r from-fifa-blue to-fifa-purple text-blackn font-bold px-4 py-2 rounded-lg hover:from-blue-500 hover:to-blue-400 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center text-fifa-blue hover:text-fifa-purple font-semibold transition-colors"
          >
            ← Volver al Inicio
          </Link>
        </div>
      </div>

      {/* Carrito lateral */}
      {mostrarCarrito && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMostrarCarrito(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-800">Tu Carrito</h2>
                <button
                  onClick={() => setMostrarCarrito(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {carrito.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🛒</div>
                    <p className="text-gray-600">Tu carrito está vacío</p>
                    <p className="text-gray-500 text-sm mt-2">¡Agrega algunos productos!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {carrito.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg">
                        <img
                          src={item.imagen}
                          alt={item.nombre}
                          className="w-16 h-16 object-cover rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://placehold.co/64x64/6300E9/FFFFFF?text=${item.nombre.charAt(0)}`;
                          }}
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{item.nombre}</h4>
                          <p className="text-fifa-blue font-bold">${item.precio.toFixed(2)}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => actualizarCantidad(item.id, item.cantidad - 1)}
                            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-semibold">{item.cantidad}</span>
                          <button
                            onClick={() => actualizarCantidad(item.id, item.cantidad + 1)}
                            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => eliminarDelCarrito(item.id)}
                          className="text-fifa-red hover:text-red-700 ml-2"
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {carrito.length > 0 && (
                <div className="border-t p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xl font-bold text-gray-800">Total:</span>
                    <span className="text-2xl font-bold text-fifa-red">
                      ${totalCarrito.toFixed(2)}
                    </span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-fifa-green to-fifa-yellow text-gray-900 py-3 rounded-lg font-bold hover:from-green-500 hover:to-yellow-400 transition-all duration-200 shadow-lg">
                    Proceder al Pago
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}