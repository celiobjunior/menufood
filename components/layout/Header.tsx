'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">MF</span>
            </div>
            <span className="font-semibold text-xl">Menu Food</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition">
              Início
            </Link>
            <Link href="/busca" className="text-gray-700 hover:text-primary transition">
              Restaurantes
            </Link>
            <Link href="/categorias" className="text-gray-700 hover:text-primary transition">
              Categorias
            </Link>
            <Link href="/sobre" className="text-gray-700 hover:text-primary transition">
              Sobre
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link href="/favoritos" className="p-2 hover:bg-gray-100 rounded-lg transition">
              <Heart className="w-5 h-5 text-gray-700" />
            </Link>
            <button className="hidden md:block px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition">
              Entrar
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              href="/busca"
              className="text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Restaurantes
            </Link>
            <Link
              href="/categorias"
              className="text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Categorias
            </Link>
            <Link
              href="/sobre"
              className="text-gray-700 hover:text-primary transition py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre
            </Link>
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition">
              Entrar
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
