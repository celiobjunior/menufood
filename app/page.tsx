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
      <section className="relative py-20 bg-gradient-to-br from-primary via-orange-500 to-orange-600 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-2xl">🎉</span>
              <span className="text-sm font-medium">Mais de 1.000 restaurantes cadastrados</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Pronto para descobrir seu próximo restaurante favorito?
            </h2>
            <p className="text-xl md:text-2xl mb-10 opacity-95 max-w-2xl mx-auto">
              Junte-se a milhares de pessoas que já usam o Menu Food para encontrar os melhores lugares para comer.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10 max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1">1000+</div>
                <div className="text-sm opacity-90">Restaurantes</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1">50k+</div>
                <div className="text-sm opacity-90">Usuários</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <div className="text-3xl font-bold mb-1">4.8★</div>
                <div className="text-sm opacity-90">Avaliação</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => router.push('/busca')}
                className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl hover:shadow-2xl hover:scale-105 transform"
              >
                Começar Agora
              </button>
              <button
                onClick={() => router.push('/sobre')}
                className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition"
              >
                Saiba Mais
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-6 justify-center items-center text-sm opacity-80">
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>100% Gratuito</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>Sem cadastro necessário</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✓</span>
                <span>Informações sempre atualizadas</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
