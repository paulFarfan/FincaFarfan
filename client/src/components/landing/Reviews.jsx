import ReviewCard from "../ui/ReviewCard";

function Reviews() {
  const reviews = [
    {
      name: "Carlos M.",
      rating: 5,
      comment:
        "Un lugar increíble para descansar y disfrutar de la naturaleza.",
    },

    {
      name: "Ana G.",
      rating: 5,
      comment: "La experiencia fue maravillosa, el paisaje es espectacular.",
    },

    {
      name: "Juan P.",
      rating: 4,
      comment: "Perfecto para desconectarse del ruido de la ciudad.",
    },
  ];

  return (
    <section className="py-24 bg-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-slate-800 mb-12">
          Opiniones de visitantes
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <ReviewCard
              key={i}
              name={review.name}
              rating={review.rating}
              comment={review.comment}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
