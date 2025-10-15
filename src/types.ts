// src/types.ts
export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
}

export interface ProductoEnCarrito extends Producto {
  cantidad: number;
}