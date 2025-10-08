import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function DessertCard({ name, image, price }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white/30 backdrop-blur-md rounded-xl shadow-lg p-4 flex flex-col items-center">
      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />
      <h2 className="text-choco font-bold text-lg">{name}</h2>
      <p className="text-choco/80 mb-3">${price}</p>
      <button
        onClick={() => addToCart({ name, price })}
        className="bg-pastelPink text-white px-4 py-1 rounded-lg hover:bg-lavender transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
