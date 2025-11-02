'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { mockRestaurants } from '@/data/mock';
import RestaurantCard from '@/components/home/RestaurantCard';
import Pill from '@/components/ui/Pill';
import { useFilters } from '@/hooks/useFilters';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams?.get('q') || '';
  const initialCategory = searchParams?.get('category') || '';

  const [showFilters, setShowFilters] = useState(false);
  const { filters, setFilters, sortBy, setSortBy, filteredRestaurants, resultsCount } = useFilters(
    mockRestaurants,
    initialSearch
  );

  // Set initial category if provided
  if (initialCategory && filters.category !== initialCategory) {
    setFilters({ ...filters, category: initialCategory });
  }

  const activeFiltersCount =
    (filters.category ? 1 : 0) +
    (filters.rating > 0 ? 1 : 0) +
    (filters.features.delivery ? 1 : 0) +
    (filters.features.reservation ? 1 : 0) +
    (filters.features.openNow ? 1 : 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm sticky top-16 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="Buscar restaurantes..."
                className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition md:hidden"
            >
              <Filter className="w-5 h-5" />
              Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
          </div>

          {/* Sort Pills */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {(['relevance', 'distance', 'rating', 'price'] as const).map((sort) => (
              <Pill
                key={sort}
                active={sortBy === sort}
                onClick={() => setSortBy(sort)}
              >
                {sort === 'relevance' && 'Relevância'}
                {sort === 'distance' && 'Distância'}
                {sort === 'rating' && 'Avaliação'}
                {sort === 'price' && 'Preço'}
              </Pill>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-80 bg-white p-6 rounded-lg shadow h-fit sticky top-32`}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5" />
                Filtros
              </h3>
              {activeFiltersCount > 0 && (
                <button
                  onClick={() => setFilters({
                    search: filters.search,
                    category: null,
                    priceRange: [1, 4],
                    rating: 0,
                    features: { delivery: false, reservation: false, openNow: false },
                  })}
                  className="text-sm text-primary hover:underline"
                >
                  Limpar
                </button>
              )}
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <label className="block font-medium mb-2">Avaliação mínima</label>
              <select
                value={filters.rating}
                onChange={(e) => setFilters({ ...filters, rating: Number(e.target.value) })}
                className="w-full p-2 border rounded-lg"
              >
                <option value="0">Todas</option>
                <option value="3">3+ estrelas</option>
                <option value="4">4+ estrelas</option>
                <option value="4.5">4.5+ estrelas</option>
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="mb-6">
              <label className="block font-medium mb-2">Faixa de preço</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((price) => (
                  <button
                    key={price}
                    onClick={() => setFilters({ ...filters, priceRange: [1, price] })}
                    className={`px-3 py-2 border rounded ${
                      filters.priceRange[1] >= price
                        ? 'bg-primary text-white border-primary'
                        : 'border-gray-300'
                    }`}
                  >
                    {'$'.repeat(price)}
                  </button>
                ))}
              </div>
            </div>

            {/* Features Filter */}
            <div className="mb-6">
              <label className="block font-medium mb-2">Facilidades</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.features.delivery}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        features: { ...filters.features, delivery: e.target.checked },
                      })
                    }
                    className="w-4 h-4"
                  />
                  <span>Delivery</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.features.reservation}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        features: { ...filters.features, reservation: e.target.checked },
                      })
                    }
                    className="w-4 h-4"
                  />
                  <span>Aceita reserva</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.features.openNow}
                    onChange={(e) =>
                      setFilters({
                        ...filters,
                        features: { ...filters.features, openNow: e.target.checked },
                      })
                    }
                    className="w-4 h-4"
                  />
                  <span>Aberto agora</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Results */}
          <main className="flex-1">
            <p className="text-gray-600 mb-6">
              {resultsCount} {resultsCount === 1 ? 'restaurante encontrado' : 'restaurantes encontrados'}
            </p>

            {filteredRestaurants.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Nenhum restaurante encontrado</p>
                <p className="text-gray-400 mt-2">Tente ajustar seus filtros</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Carregando...</div>}>
      <SearchContent />
    </Suspense>
  );
}
