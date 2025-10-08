import React from "react";

export default function ThankYou() {
  return (
    <div
      id="thankyou"
      className="max-w-md mx-auto mt-10 p-6 bg-lavender/30 backdrop-blur-md rounded-xl shadow-lg text-center"
    >
      <h2 className="text-3xl font-bold text-choco mb-4">🎉 Thank You!</h2>
      <p className="text-choco/80 mb-4">
        Your order has been placed successfully! 🍰
      </p>
      <p className="text-choco/70">
        SweetRush will start preparing your desserts shortly.
      </p>
    </div>
  );
}
