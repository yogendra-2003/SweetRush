import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-lavender/30 backdrop-blur-md mt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Branding */}
        <div className="text-choco font-bold text-2xl mb-4 md:mb-0">
          SweetRush 🍰
        </div>

        {/* Social Icons */}
        <div className="flex space-x-6 mb-4 md:mb-0">
          <a
            href="#"
            className="text-choco hover:text-pastelPink transition text-xl"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="text-choco hover:text-pastelPink transition text-xl"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="text-choco hover:text-pastelPink transition text-xl"
          >
            <FaTwitter />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-choco/70 text-sm">
          &copy; {new Date().getFullYear()} SweetRush. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
