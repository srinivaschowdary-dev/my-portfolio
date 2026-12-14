
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-[#292D36] bg-[#101114]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">

        {/* Logo */}
        <a
          href="#home"
          data-cursor="HOME"
          className="text-lg font-semibold tracking-tight text-[#F2F3F5]"
        >
          SY<span className="text-[#8AB4F8]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              data-cursor={link.name.toUpperCase()}
              className="text-sm text-[#9298A5] transition-colors duration-300 hover:text-[#8AB4F8]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Let's Talk Button */}
        <a
          href="#contact"
          data-cursor="LET'S TALK"
          className="hidden items-center gap-2 rounded-full border border-[#8AB4F8]/40 px-5 py-2.5 text-sm text-[#F2F3F5] transition-all duration-300 hover:border-[#8AB4F8] hover:bg-[#8AB4F8] hover:text-[#101114] md:flex"
        >
          Let's Talk <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          data-cursor={menuOpen ? "CLOSE" : "MENU"}
          className="text-[#F2F3F5] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#292D36] bg-[#101114] md:hidden"
          >
            <div className="flex flex-col px-6 py-5">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  data-cursor={link.name.toUpperCase()}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[#292D36] py-4 text-sm text-[#9298A5] transition-colors duration-300 hover:text-[#8AB4F8]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
