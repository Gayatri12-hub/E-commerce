import React from "react";
import myhero from '../assets/images/isometric-laptop-with-shopping-cart-keypad.png';
export default function Hero() {
  return (
    <section className="bg-[#F2F0F1] py-16 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            FIND CLOTHES THAT MATCH YOUR STYLE
          </h1>
          <p className="text-gray-500 mb-8 max-w-md">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality.
          </p>
          <button className="bg-black text-white px-10 py-4 rounded-full font-medium hover:bg-gray-800 transition">
            Shop Now
          </button>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="w-80 h-96 bg-gray-300 rounded-2xl flex items-center justify-center text-gray-500">
               <img src={myhero} className="img-fluid w-100 mb-3" alt="Featured Product" />
          </div>
        </div>
      </div>
    </section>
  );
}