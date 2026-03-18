'use client';

import { useState } from 'react';

interface RatingStarsProps {
  value: number;
  onChange?: (value: number) => void;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
}

const sizes = {
  sm: 16,
  md: 20,
  lg: 24,
};

export default function RatingStars({ value, onChange, size = 'md', readonly = false }: RatingStarsProps) {
  const [hover, setHover] = useState<number | null>(null);
  const current = hover !== null ? hover : value;

  return (
    <div className='inline-flex items-center gap-1' aria-label={`Valoración ${current} de 5`}>
      {Array.from({ length: 5 }, (_, idx) => {
        const starValue = idx + 1;
        const isFilled = starValue <= current;

        return (
          <button
            key={starValue}
            type='button'
            onMouseEnter={() => !readonly && setHover(starValue)}
            onMouseLeave={() => !readonly && setHover(null)}
            onClick={() => !readonly && onChange?.(starValue)}
            className='rounded focus:outline-none'
            aria-label={`Estrella ${starValue}`}
            disabled={readonly}
            style={{ fontSize: sizes[size] }}
          >
            <span className={isFilled ? 'text-amber-400' : 'text-stone-300'}>
              {isFilled ? '★' : '☆'}
            </span>
          </button>
        );
      })}
      <span className='text-xs text-stone-500'>({current.toFixed(1)})</span>
    </div>
  );
}
