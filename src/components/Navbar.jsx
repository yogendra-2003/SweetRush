import React, { useContext } from "react";
import { FaHome, FaUtensils, FaShoppingCart, FaUser } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="backdrop-blur-md bg-white/30 fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div
          className="text-2xl font-bold text-choco cursor-pointer"
          onClick={() => handleScroll("home")}
        >
          SweetRush 🍰
        </div>
        <div className="flex items-center space-x-6">
          <button
            onClick={() => handleScroll("home")}
            className="flex items-center text-choco hover:text-pastelPink transition"
          >
            <FaHome className="mr-1" /> Home
          </button>
          <button
            onClick={() => handleScroll("menu")}
            className="flex items-center text-choco hover:text-pastelPink transition"
          >
            <FaUtensils className="mr-1" /> Menu
          </button>
          <button
            onClick={() => handleScroll("cart")}
            className="flex items-center text-choco hover:text-pastelPink transition relative"
          >
            <FaShoppingCart className="mr-1" /> Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-pastelPink text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          {!user ? (
            <button
              onClick={() => handleScroll("login")}
              className="flex items-center text-choco hover:text-pastelPink transition"
            >
              <FaUser className="mr-1" /> Login
            </button>
          ) : (
            <button
              onClick={logout}
              className="flex items-center text-red-500 hover:text-red-700 transition"
            >
              <FaUser className="mr-1" /> Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
