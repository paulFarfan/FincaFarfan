function Experiences() {
  const experiences = [
    {
      title: "Piscina",
      description: "Disfruta de nuestra piscina rodeada de naturaleza.",
    },

    {
      title: "Zona BBQ",
      description: "Espacio ideal para asados y reuniones.",
    },

    {
      title: "Cancha de voleibol",
      description: "Perfecta para actividades y diversión en grupo.",
    },

    {
      title: "Parqueadero",
      description: "Amplio espacio seguro para vehículos.",
    },

    {
      title: "Senderos naturales",
      description: "Caminatas rodeadas de naturaleza.",
    },

    {
      title: "Zona de fogata",
      description: "Noches tranquilas alrededor del fuego.",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-800 mb-12">
          Servicios y amenidades
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold">{exp.title}</h3>

              <p className="mt-3 text-slate-600">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
