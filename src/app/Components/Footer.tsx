export default function Footer() {
  const footerColumns = [
    {
      title: "Casos de Uso",
      items: ["Pizarra en línea", "Colaboración en equipo"]
    },
    {
      title: "Explorar",
      items: ["Diseño", "Funciones de Colaboración"]
    },
    {
      title: "Recursos",
      items: ["Blog", "Apoyo"]
    }
  ];

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Columna de redes sociales */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
              FIFA 2026
            </h3>
            <p className="text-gray-400 mb-6">Síguenos en redes sociales para estar al tanto de todas las novedades del Mundial.</p>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                <button
                  key={social}
                  className="w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110"
                >
                  <span className="text-sm font-bold">{social[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Columnas de enlaces */}
          {footerColumns.map((column, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4 text-yellow-400">{column.title}</h4>
              <ul className="space-y-2">
                {column.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <button className="text-gray-400 transition-colors duration-200 hover:text-yellow-400">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
          <p>&copy; 2024 FIFA 2026. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}