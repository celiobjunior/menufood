import Link from 'next/link';
import Image from 'next/image';
import { Restaurant } from '@/lib/types';
import StarRating from '../ui/StarRating';
import PriceRange from '../ui/PriceRange';
import Badge from '../ui/Badge';
import { formatDistance } from '@/lib/utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurante/${restaurant.id}`}>
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition-shadow">
        <div className="relative h-48">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
          />
          <Badge
            variant={restaurant.isOpen ? 'success' : 'warning'}
            className="absolute top-3 left-3"
            icon
          >
            {restaurant.isOpen ? 'Aberto agora' : `Abre às ${restaurant.openTime}`}
          </Badge>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{restaurant.name}</h3>
          <div className="flex items-center gap-2 mb-2">
            <StarRating rating={restaurant.rating} size="sm" />
            <span className="text-gray-500 text-sm">({restaurant.reviewCount})</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <span>{restaurant.category}</span>
            <span>•</span>
            <PriceRange level={restaurant.priceRange} />
            <span>•</span>
            <span>{formatDistance(restaurant.distance)}</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {restaurant.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
