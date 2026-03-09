function Location() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-slate-800">Cómo llegar</h2>

          <p className="mt-6 text-slate-600 leading-relaxed">
            Finca Farfán se encuentra rodeada de naturaleza, ofreciendo un
            ambiente perfecto para descansar y disfrutar del campo colombiano.
          </p>

          <p className="mt-4 text-slate-600">
            Acceso fácil en vehículo y a pocos minutos de los principales puntos
            de la región.
          </p>

          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Ver en Google Maps
          </button>
        </div>

        <div className="rounded-xl overflow-hidden shadow-xl">
          <iframe
            className="w-full h-[350px]"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0817%2C4.6097%2C-74.0717%2C4.6197&layer=mapnik"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Location;
