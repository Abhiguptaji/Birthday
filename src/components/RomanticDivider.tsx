import { Heart } from 'lucide-react';

interface RomanticDividerProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function RomanticDivider({
  variant = 'light',
  className = '',
}: RomanticDividerProps) {
  const lineColor =
    variant === 'dark'
      ? 'from-transparent via-gold/45 to-transparent'
      : 'from-transparent via-rose/35 to-transparent';
  const heartColor =
    variant === 'dark' ? 'text-blush fill-blush/40' : 'text-rose fill-rose/25';

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex w-44 items-center justify-center gap-3 sm:w-56 ${className}`}
    >
      <span className={`h-[1px] flex-1 bg-gradient-to-r ${lineColor}`} />
      <Heart className={`h-3.5 w-3.5 shrink-0 ${heartColor}`} />
      <span className={`h-[1px] flex-1 bg-gradient-to-r ${lineColor}`} />
    </div>
  );
}
