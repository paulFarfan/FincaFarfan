function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">Finca Farfán</h1>

        <div className="flex gap-6 text-sm">
          <a className="cursor-pointer hover:text-blue-600">Historia</a>
          <a className="cursor-pointer hover:text-blue-600">Galería</a>
          <a className="cursor-pointer hover:text-blue-600">Rentas</a>
          <a className="cursor-pointer hover:text-blue-600">Opiniones</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
