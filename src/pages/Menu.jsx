import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const desserts = [
  {
    name: "Chocolate Cake",
    price: 12,
    image: "/images/chocolate-cake.jpg",
  },
  {
    name: "Cheesecake",
    price: 15,
    image: "/images/cheesecake.jpg",
  },
  {
    name: "Brownies",
    price: 8,
    image: "/images/brownies.jpg",
  },
];

export default function Menu() {
  const { addToCart } = useContext(CartContext);

  return (
    <div
      id="menu"
      className="max-w-7xl mx-auto mt-28 px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
    >
      {desserts.map((dessert, idx) => (
        <div
          key={idx}
          className="bg-cream/70 backdrop-blur-md rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition"
        >
          <img
            src={dessert.image}
            alt={dessert.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-choco">{dessert.name}</h3>
            <p className="text-choco/80 mt-2">${dessert.price}</p>
            <button
              onClick={() => addToCart(dessert)}
              className="mt-4 w-full bg-pastelPink text-white py-2 rounded-lg hover:bg-lavender transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
