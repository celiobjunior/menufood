import { cn } from '@/lib/utils';

interface PillProps {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  size?: 'sm' | 'md';
  className?: string;
}

export default function Pill({ active = false, onClick, children, size = 'md', className }: PillProps) {
  const sizes = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full font-medium whitespace-nowrap transition-colors',
        sizes[size],
        active
          ? 'bg-primary text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
        className
      )}
    >
      {children}
    </button>
  );
}
