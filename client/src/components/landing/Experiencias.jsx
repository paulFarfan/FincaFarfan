import finca from "../../assets/images/fincaportada.jpg";

function Rentals() {
  const rentals = [
    {
      title: "Estadía en la finca",
      description: "Disfruta de la tranquilidad del campo colombiano.",
    },
    {
      title: "Eventos privados",
      description: "Celebra momentos especiales en un entorno natural.",
    },
    {
      title: "Fin de semana rural",
      description: "Escapa de la ciudad y reconecta con la naturaleza.",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-800 mb-12">
          Experiencias en la finca
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {rentals.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
            >
              <img
                src={finca}
                className="h-48 w-full object-cover hover:scale-105 transition duration-500"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>

                <p className="mt-3 text-slate-600">{item.description}</p>

                <button className="mt-6 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Rentals;
