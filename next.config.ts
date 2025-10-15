import type { NextConfig } from "next";
const  nextConfig: NextConfig= {
  images: {
    remotePatterns: [
      {
        protocol: 'https', // El protocolo de la URL (usualmente https)
        hostname: 'randomuser.me', // El dominio del que permitirás imágenes
        port: '', // El puerto, si es que lo tiene (usualmente se deja vacío)
        pathname: '/api/portraits/**', // La ruta específica de las imágenes. '**' es un comodín que significa "cualquier ruta que siga".
      },
    ],
  },
};


export default nextConfig;