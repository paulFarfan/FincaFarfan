function ReviewCard({ name, comment, rating }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-300 rounded-full"></div>

        <div>
          <h4 className="font-semibold">{name}</h4>
          <div className="text-yellow-500">{"⭐".repeat(rating)}</div>
        </div>
      </div>

      <p className="mt-4 text-slate-600">{comment}</p>
    </div>
  );
}

export default ReviewCard;
