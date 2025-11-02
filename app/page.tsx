'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, UtensilsCrossed, Heart, MapPin } from 'lucide-react';
import { mockRestaurants, categories } from '@/data/mock';
import RestaurantCard from '@/components/home/RestaurantCard';
import CategoryCard from '@/components/home/CategoryCard';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/busca?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push('/busca');
    }
  };

  const popularRestaurants = mockRestaurants.slice(0, 6);
  const topCategories = categories.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-orange-50 to-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Descubra os melhores restaurantes perto de você
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Encontre cardápios completos com preços transparentes e fotos deliciosas.
            Nunca mais desista de um restaurante por falta de informação.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="O que você quer comer hoje?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-32 py-4 rounded-full shadow-lg text-lg border-2 border-transparent focus:border-primary focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white px-8 py-2 rounded-full hover:bg-primary-hover transition"
              >
                Buscar
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">Explore por Categoria</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {topCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Restaurants */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Populares perto de você</h2>
            <button
              onClick={() => router.push('/busca')}
              className="text-primary hover:text-primary-hover font-medium"
            >
              Ver todos →
            </button>
          </div>
          <p className="text-gray-600 mb-8">
            Os restaurantes mais bem avaliados na sua região
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Como funciona</h2>
          <p className="text-gray-600 text-center mb-12">Simples, rápido e sem surpresas</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Busque</h3>
              <p className="text-gray-600">
                Digite o que você quer comer ou escolha uma categoria. Nosso sistema encontra os
                melhores restaurantes perto de você.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <UtensilsCrossed className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Explore</h3>
              <p className="text-gray-600">
                Veja cardápios completos com fotos, preços e avaliações reais. Tudo transparente,
                sem surpresas na hora de pedir.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Decida</h3>
              <p className="text-gray-600">
                Com todas as informações em mãos, escolha onde ir com confiança. Salve seus
                favoritos para próximas vezes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-orange-500">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para descobrir seu próximo restaurante favorito?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a milhares de pessoas que já usam o Menu Food para encontrar os melhores
            lugares para comer.
          </p>
          <button
            onClick={() => router.push('/busca')}
            className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition"
          >
            Começar Agora
          </button>
        </div>
      </section>
    </>
  );
}
