import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login"; // ✅ Import Login
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import StarsBackground from "./components/StarsBackground";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <div className="relative bg-[#3B1E08] min-h-screen font-sans overflow-hidden">
  <StarsBackground />
  <Navbar />
  <main className="pt-24 relative z-10">
    <Home />
    <Menu />
    <Checkout />
    <Login />
  </main>
  <Footer />
</div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
