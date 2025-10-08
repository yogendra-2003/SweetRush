import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import ThankYou from "../components/ThankYou";

export default function Checkout() {
  const { user } = useContext(AuthContext);
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-28 p-6 bg-white/30 backdrop-blur-md rounded-xl shadow-lg text-center">
        <h2 className="text-2xl font-bold text-choco mb-4">
          Please Login to Checkout
        </h2>
        <p className="text-choco/80">
          You must login first. Scroll to the Login section above.
        </p>
      </div>
    );
  }

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const placeOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      const thankSection = document.getElementById("thankyou");
      if (thankSection) thankSection.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <div className="max-w-3xl mx-auto mt-28 px-4">
      <h1 className="text-4xl font-bold text-choco mb-6 text-center">Checkout</h1>

      {cartItems.length === 0 && !orderPlaced ? (
        <p className="text-choco/80 text-center">Your cart is empty.</p>
      ) : (
        <div className="bg-white/30 backdrop-blur-md rounded-xl p-6 shadow-md">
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

          {cartItems.length > 0 && (
            <>
              <div className="flex justify-between font-bold text-choco mt-4">
                <span>Total:</span>
                <span>${total}</span>
              </div>

              <button
                onClick={placeOrder}
                className="mt-4 w-full bg-pastelPink text-white py-2 rounded-lg hover:bg-lavender transition"
              >
                Place Order
              </button>
            </>
          )}
        </div>
      )}

      {orderPlaced && <ThankYou />}
    </div>
  );
}
