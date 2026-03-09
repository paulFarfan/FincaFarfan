import portada from "../../assets/images/fincaportada.jpg";

function Hero() {
  return (
    <section className="relative h-[650px] flex items-center justify-center text-center overflow-hidden">
      <img
        src={portada}
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>

      <div className="relative z-10 text-white max-w-3xl px-6">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Descubre la tranquilidad de Finca Farfán
        </h1>

        <p className="mt-6 text-lg text-slate-200">
          Un destino rural rodeado de naturaleza, ideal para desconectarse y
          disfrutar.
        </p>

        <button className="mt-8 px-8 py-3 bg-white text-black rounded-full font-semibold hover:bg-slate-200 transition duration-300">
          Reservar estancia
        </button>
      </div>

      <div className="absolute bottom-8 text-white text-sm">↓ Explorar</div>
    </section>
  );
}

export default Hero;
