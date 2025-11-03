import { cn } from '@/lib/utils';

interface BadgeProps {
  variant?: 'success' | 'warning' | 'default' | 'error';
  children: React.ReactNode;
  className?: string;
  icon?: boolean;
}

export default function Badge({ variant = 'default', children, className, icon = false }: BadgeProps) {
  const variants = {
    success: 'bg-success text-white border-success shadow-sm',
    warning: 'bg-gray-700 text-white border-gray-700 shadow-sm',
    error: 'bg-red-600 text-white border-red-600 shadow-sm',
    default: 'bg-gray-600 text-white border-gray-600 shadow-sm',
  };

  const icons = {
    success: '●',
    warning: '○',
    error: '○',
    default: '○',
  };

  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold border backdrop-blur-sm',
      variants[variant],
      className
    )}>
      {icon && <span className="text-[10px]">{icons[variant]}</span>}
      {children}
    </span>
  );
}
