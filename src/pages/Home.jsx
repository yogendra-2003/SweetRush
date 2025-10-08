import React from "react";

const featuredDesserts = [
  {
    name: "Chocolate Cake",
    image: "/images/chocolate-cake.jpg",
  },
  {
    name: "Cheesecake",
    image: "/images/cheesecake.jpg",
  },
  {
    name: "Brownies",
    image: "/images/brownies.jpg",
  },
];

export default function Home() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById("menu");
    if (menuSection) menuSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="home" className="mt-28">
      {/* Hero Section */}
      <section className="relative bg-lavender/30 backdrop-blur-md rounded-xl mx-4 md:mx-10 p-10 flex flex-col items-center text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold text-choco mb-4">
          Welcome to SweetRush 🍰
        </h1>
        <p className="text-choco/80 text-lg md:text-xl mb-6">
          Your one-stop dessert shop for cakes, brownies, and cheesecakes!
        </p>
        <button
          onClick={scrollToMenu}
          className="bg-pastelPink text-white py-2 px-6 rounded-lg hover:bg-lavender transition text-lg"
        >
          Explore Menu
        </button>
      </section>

      {/* Featured Desserts */}
      <section className="max-w-7xl mx-auto mt-16 px-4">
        <h2 className="text-3xl font-bold text-choco mb-8 text-center">
          Featured Desserts
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {featuredDesserts.map((dessert, idx) => (
            <div
              key={idx}
              className="bg-cream/70 backdrop-blur-md rounded-xl shadow-lg overflow-hidden hover:scale-105 transform transition"
            >
              <img
                src={dessert.image}
                alt={dessert.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-xl font-bold text-choco">{dessert.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
