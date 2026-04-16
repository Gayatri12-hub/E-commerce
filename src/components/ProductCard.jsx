export default function ProductCard({ name, price, rating, img }) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 mb-4">
        <div className="w-full h-full bg-gray-200 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
          <img src={img} className="object-cover w-full h-full" alt={name} />
        </div>
      </div>
      <h3 className="font-bold text-lg text-gray-800">{name}</h3>
      <div className="flex text-yellow-400 text-sm my-1">
        {"★".repeat(Math.floor(rating))} <span className="text-gray-400 ml-2">{rating}/5</span>
      </div>
      <p className="font-bold text-xl">₹{price * 5}</p>
    </div>
  );
}