'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { categories } from '@/data/mock';
import Badge from '@/components/ui/Badge';
import PriceRange from '@/components/ui/PriceRange';

export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'alphabetical' | 'restaurants'>('popular');

  const filteredCategories = useMemo(() => {
    let filtered = categories;

    if (searchTerm) {
      filtered = filtered.filter((cat) =>
        cat.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'alphabetical':
          return a.name.localeCompare(b.name);
        case 'restaurants':
          return b.restaurantCount - a.restaurantCount;
        default:
          return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      }
    });

    return sorted;
  }, [searchTerm, sortBy]);

  const trendingCategories = categories.filter((cat) => cat.trending);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Explore por Tipo de Cozinha</h1>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Descubra sabores do mundo todo, encontre seu próximo restaurante favorito
          </p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar tipo de cozinha..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg shadow border focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </section>

      {/* Trending Categories */}
      {!searchTerm && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            🔥 Categorias em Alta
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trendingCategories.map((cat) => (
              <Link key={cat.id} href={`/busca?category=${cat.slug}`}>
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition group">
                  <div className="relative h-48">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover group-hover:scale-105 transition"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{cat.name}</h3>
                    <p className="text-gray-500 text-sm">{cat.restaurantCount} restaurantes</p>
                    <PriceRange level={cat.avgPrice} className="mt-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All Categories */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Todas as Categorias</h2>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="popular">Mais populares</option>
            <option value="alphabetical">A-Z</option>
            <option value="restaurants">Mais restaurantes</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCategories.map((category) => (
            <Link key={category.id} href={`/busca?category=${category.slug}`}>
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition group cursor-pointer">
                <div className="relative h-48">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-105 transition"
                  />
                  {category.isNew && (
                    <Badge className="absolute top-2 right-2" variant="success">
                      NOVO
                    </Badge>
                  )}
                  {category.trending && (
                    <Badge className="absolute top-2 left-2" variant="warning">
                      🔥 Em alta
                    </Badge>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{category.restaurantCount} restaurantes</p>
                  <PriceRange level={category.avgPrice} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhuma categoria encontrada</p>
          </div>
        )}
      </section>
    </div>
  );
}
