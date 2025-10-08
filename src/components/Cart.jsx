import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="mt-8 p-6 bg-white/30 backdrop-blur-md rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-choco mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-choco/80">Cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center border-b border-choco/20 py-2"
            >
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${item.price * item.quantity}</span>
              <button
                onClick={() => removeFromCart(item.name)}
                className="text-red-500 hover:underline ml-4"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex justify-between font-bold text-choco mt-4">
            <span>Total:</span>
            <span>${total}</span>
          </div>
          <button
            onClick={() => {
              alert("Order placed successfully! 🎉");
              clearCart();
            }}
            className="mt-4 w-full bg-pastelPink text-white py-2 rounded-lg hover:bg-lavender transition"
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}
