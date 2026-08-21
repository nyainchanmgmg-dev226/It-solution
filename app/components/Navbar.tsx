"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-slate-800 bg-slate-950/95">
      <div className="mx-auto max-w-7xl px-6">

        <div className="flex items-center justify-between py-5">

          {/* Logo */}
          <a href="#" className="text-2xl font-bold">
            <span className="text-cyan-400">IT</span> Solutions
          </a>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">

            <a href="#" className="hover:text-cyan-400">
              Home
            </a>

            <a href="#services" className="hover:text-cyan-400">
              Services
            </a>

            <a href="#about" className="hover:text-cyan-400">
              About
            </a>

            <a href="#contact" className="hover:text-cyan-400">
              Contact
            </a>

            <a
              href="#contact"
              className="rounded-lg bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Get a Quote
            </a>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg border border-slate-700 p-2 text-slate-200 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>

        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="border-t border-slate-800 py-5 md:hidden">

            <div className="flex flex-col gap-4 text-slate-300">

              <a
                href="#"
                onClick={() => setOpen(false)}
                className="hover:text-cyan-400"
              >
                Home
              </a>

              <a
                href="#services"
                onClick={() => setOpen(false)}
                className="hover:text-cyan-400"
              >
                Services
              </a>

              <a
                href="#about"
                onClick={() => setOpen(false)}
                className="hover:text-cyan-400"
              >
                About
              </a>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="hover:text-cyan-400"
              >
                Contact
              </a>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-lg bg-cyan-500 px-5 py-3 text-center font-semibold text-slate-950"
              >
                Get a Quote
              </a>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}
