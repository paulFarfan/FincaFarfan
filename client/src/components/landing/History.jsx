import finca from "../../assets/images/fincaportada.jpg";

function History() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-slate-800">
            La historia de Finca Farfán
          </h2>

          <p className="mt-6 text-slate-600 leading-relaxed">
            Un lugar donde la naturaleza, la tradición y la tranquilidad del
            campo colombiano crean una experiencia única para quienes buscan
            desconectarse y disfrutar del paisaje.
          </p>

          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Conocer más
          </button>
        </div>

        <div className="overflow-hidden rounded-xl">
          <img
            src={finca}
            className="rounded-xl shadow-xl hover:scale-105 transition duration-500"
          />
        </div>
      </div>
    </section>
  );
}

export default History;
