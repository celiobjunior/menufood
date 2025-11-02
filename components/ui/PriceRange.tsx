import { cn } from '@/lib/utils';

interface PriceRangeProps {
  level: 1 | 2 | 3 | 4;
  className?: string;
}

export default function PriceRange({ level, className }: PriceRangeProps) {
  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: 4 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'text-sm font-medium',
            i < level ? 'text-success' : 'text-gray-300'
          )}
        >
          $
        </span>
      ))}
    </div>
  );
}
