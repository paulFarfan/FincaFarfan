import finca from "../../assets/images/fincaportada.jpg";

function Gallery() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-800 mb-12">Galería</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="overflow-hidden rounded-xl">
            <img
              src={finca}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl">
            <img
              src={finca}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl">
            <img
              src={finca}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl">
            <img
              src={finca}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl">
            <img
              src={finca}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>

          <div className="overflow-hidden rounded-xl">
            <img
              src={finca}
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
//{images.map((img, i) => (

// <div key={i} className="overflow-hidden rounded-xl">
//   <img src={img} className="w-full h-64 object-cover hover:scale-110 transition duration-500" />
// </div>

//))}
export default Gallery;
