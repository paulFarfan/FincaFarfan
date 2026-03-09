function Contact() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-800">
          Reserva o contáctanos
        </h2>

        <form className="mt-12 grid gap-6">
          <input
            type="text"
            placeholder="Nombre"
            className="p-4 rounded-lg border border-slate-300"
          />

          <input
            type="email"
            placeholder="Email"
            className="p-4 rounded-lg border border-slate-300"
          />

          <input
            type="date"
            className="p-4 rounded-lg border border-slate-300"
          />

          <textarea
            placeholder="Mensaje"
            rows="4"
            className="p-4 rounded-lg border border-slate-300"
          />

          <button className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
