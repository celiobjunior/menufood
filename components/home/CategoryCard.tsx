import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/lib/types';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/busca?category=${category.slug}`}>
      <div className="relative group cursor-pointer">
        <div className="relative h-32 w-32 mx-auto rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform"
          />
        </div>
        <div className="text-center mt-3">
          <h3 className="font-semibold">{category.name}</h3>
          <p className="text-sm text-gray-500">{category.restaurantCount} restaurantes</p>
        </div>
      </div>
    </Link>
  );
}
