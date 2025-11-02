'use client';

import { useState, useMemo } from 'react';
import { Restaurant } from '@/lib/types';

export type SortOption = 'relevance' | 'distance' | 'rating' | 'price';

export interface FilterState {
  search: string;
  category: string | null;
  priceRange: number[];
  rating: number;
  features: {
    delivery: boolean;
    reservation: boolean;
    openNow: boolean;
  };
}

export function useFilters(restaurants: Restaurant[], initialSearch: string = '') {
  const [filters, setFilters] = useState<FilterState>({
    search: initialSearch,
    category: null,
    priceRange: [1, 4],
    rating: 0,
    features: {
      delivery: false,
      reservation: false,
      openNow: false,
    },
  });

  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  const filteredRestaurants = useMemo(() => {
    let filtered = restaurants;

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(searchLower) ||
          r.category.toLowerCase().includes(searchLower) ||
          r.description.toLowerCase().includes(searchLower) ||
          r.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter((r) => r.category.toLowerCase() === filters.category?.toLowerCase());
    }

    // Price range filter
    filtered = filtered.filter(
      (r) => r.priceRange >= filters.priceRange[0] && r.priceRange <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter((r) => r.rating >= filters.rating);
    }

    // Features filter
    if (filters.features.delivery) {
      filtered = filtered.filter((r) => r.features?.delivery);
    }
    if (filters.features.reservation) {
      filtered = filtered.filter((r) => r.features?.reservation);
    }
    if (filters.features.openNow) {
      filtered = filtered.filter((r) => r.isOpen);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'distance':
          return a.distance - b.distance;
        case 'rating':
          return b.rating - a.rating;
        case 'price':
          return a.priceRange - b.priceRange;
        default:
          return b.rating - a.rating; // relevance defaults to rating
      }
    });

    return sorted;
  }, [restaurants, filters, sortBy]);

  return {
    filters,
    setFilters,
    sortBy,
    setSortBy,
    filteredRestaurants,
    resultsCount: filteredRestaurants.length,
  };
}
