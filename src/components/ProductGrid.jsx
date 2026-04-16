import ProductCard from "./ProductCard";
import tshirt from "../assets/images/T-shirt.jpg";
import jeans from "../assets/images/plant.jpg";
import shirt from "../assets/images/newShirt.jpg";
import striped from "../assets/images/th.jpg";

export default function ProductGrid() {
  const products = [
    { name: "Classic T-Shirt", price: 120, rating: 4.5, img: tshirt },
    { name: "Skinny Fit Jeans", price: 240, rating: 4.8, img: jeans },
    { name: "Checkered Shirt", price: 180, rating: 4.2, img: shirt },
    { name: "Sleeve Striped T-Shirt", price: 130, rating: 4.5, img: striped },
  ];

  return (
    <section className="container mx-auto px-6 py-20">
      <h2 className="text-4xl font-black text-center mb-12 uppercase italic">New Arrivals</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((p, i) => <ProductCard key={i} {...p} />)}
      </div>
      <div className="text-center mt-12">
        <button className="border px-8 py-3 rounded-full font-medium hover:bg-gray-50">View All</button>
      </div>
    </section>
  );
}