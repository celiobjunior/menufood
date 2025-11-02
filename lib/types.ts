export interface Restaurant {
  id: string;
  name: string;
  category: string;
  priceRange: 1 | 2 | 3 | 4;
  rating: number;
  reviewCount: number;
  distance: number;
  address: string;
  fullAddress?: string;
  image: string;
  images?: string[];
  description: string;
  tags: string[];
  isOpen: boolean;
  openTime?: string;
  averagePrice: { min: number; max: number };
  hours?: {
    [key: string]: string;
  };
  features?: {
    delivery: boolean;
    reservation: boolean;
    parking: boolean;
    wifi?: boolean;
    airConditioning?: boolean;
    kidsArea?: boolean;
    petFriendly?: boolean;
  };
  menu?: MenuCategory[];
  reviews?: Review[];
  photoCount?: number;
  about?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  tags?: string[];
  rating?: number;
  reviewCount?: number;
  popular?: boolean;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  title?: string;
  text: string;
  photos?: string[];
  helpful?: number;
  restaurantReply?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  restaurantCount: number;
  avgPrice: 1 | 2 | 3 | 4;
  trending?: boolean;
  isNew?: boolean;
  promotion?: string;
}

export interface Filters {
  categories: string[];
  priceRange: number[];
  distance: number;
  rating: number;
  features: {
    delivery: boolean;
    reservation: boolean;
    parking: boolean;
    openNow: boolean;
  };
}
