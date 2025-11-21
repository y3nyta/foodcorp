
export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-amber-400 flex items-center justify-center text-white font-bold">F</div>
          <div>
            <h1 className="text-lg font-semibold">FoodCorp</h1>
            <p className="text-sm text-gray-500">Calidad y servicio</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#about" className="hover:underline">Nosotros</a>
          <a href="#menu" className="hover:underline">Menú</a>
          <a href="#services" className="hover:underline">Servicios</a>
          <a href="#contact" className="hover:underline">Contacto</a>
          <button className="ml-2 px-4 py-2 bg-amber-500 text-white rounded-md">Pedir ahora</button>
        </nav>

        <div className="md:hidden">
          <button aria-label="menu" className="p-2 bg-gray-100 rounded-md">☰</button>
        </div>
      </div>
    </header>
  );
}
