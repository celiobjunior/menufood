import { cn } from '@/lib/utils';

interface CardProps {
  hoverable?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function Card({ hoverable = false, className, children }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow',
        hoverable && 'hover:shadow-lg transition-shadow cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
