'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import RestaurantCard from '@/components/home/RestaurantCard';
import { mockRestaurants } from '@/data/mock';
import type { Restaurant } from '@/lib/types';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Restaurant[]>([]);

  useEffect(() => {
    // In a real app, this would read from localStorage
    // For now, just show some sample restaurants
    const saved = localStorage.getItem('favorites');
    if (saved) {
      const favIds = JSON.parse(saved);
      const favRestaurants = mockRestaurants.filter(r => favIds.includes(r.id));
      setFavorites(favRestaurants);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-primary fill-primary" />
          <h1 className="text-3xl font-bold">Meus Favoritos</h1>
        </div>

        {favorites.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2 text-gray-700">Nenhum favorito ainda</h2>
            <p className="text-gray-500 mb-6">
              Comece a salvar seus restaurantes favoritos para acessá-los rapidamente depois
            </p>
            <a
              href="/busca"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary-hover transition font-semibold"
            >
              Explorar Restaurantes
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
