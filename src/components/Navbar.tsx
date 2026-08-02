"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Palestras", href: "/palestras" },
  { label: "Hebraico", href: "/hebraico" },
  { label: "Vídeos", href: "/videos" },
  { label: "Agenda", href: "/agenda" },
  { label: "Contato", href: "/contato" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-navy-medium border-b border-gold/20 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-serif text-gold text-lg font-bold tracking-wide">
          ✡ Portal Ministerial
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-cream-muted hover:text-gold text-sm transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link href="/agenda" className="hidden md:inline-block btn-primary">
          Agenda de Palestras
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gold text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-navy-dark border-t border-gold/10 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-cream-muted hover:text-gold text-sm transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/agenda" className="btn-primary text-center mt-2">
            Agenda de Palestras
          </Link>
        </nav>
      )}
    </header>
  );
}
