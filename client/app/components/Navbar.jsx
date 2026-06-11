"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },  
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Trainers", href: "/trainers" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      {/* NAVBAR */}
      <div className="backdrop-blur-xl bg-black/40 border-b border-white/10 shadow-lg">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="flex items-center justify-between h-20">

            {/* LOGO */}
            <Link
              href="/"
              className="text-3xl font-extrabold tracking-wide"
            >
              <span className="text-white">Fit</span>
              <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
                Zone
              </span>
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden md:flex items-center gap-10">

              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="relative text-gray-300 hover:text-white transition duration-300 font-medium group"
                >
                  {link.name}

                  {/* UNDERLINE */}
                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-gradient-to-r from-orange-500 to-yellow-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}

            </nav>

            {/* JOIN BUTTON */}
            <div className="hidden md:block">
              <Link
                href="/join"
                className="bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-black font-bold px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:scale-105"
              >
                Join Now
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white"
            >
              {menuOpen ? "✕" : "☰"}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#020617]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6">

          <nav className="flex flex-col gap-6">

            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 hover:text-orange-400 transition text-lg font-medium"
              >
                {link.name}
              </Link>
            ))}

            {/* MOBILE JOIN BUTTON */}
            <Link
              href="/join"
              className="w-full mt-4 bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-600 hover:to-yellow-500 text-black font-bold py-3 rounded-full transition-all duration-300 text-center"
            >
              Join Now
            </Link>

          </nav>
        </div>
      </div>

    </header>
  );
}