'use client';

import { useState } from 'react';

interface StarsProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  onChange?: (value: number) => void;
}

const sizeMap = {
  sm: 16,
  md: 20,
  lg: 24,
};

export default function Stars({ value, max = 5, size = 'md', readonly = true, onChange }: StarsProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const displayed = hoverValue !== null ? hoverValue : value;

  return (
    <div className='flex items-center gap-1' aria-label={`Rating ${displayed} de ${max}`}>
      {Array.from({ length: max }, (_, index) => {
        const filled = index < Math.round(displayed);
        const icon = filled ? '★' : '☆';
        return (
          <button
            key={index}
            type='button'
            onMouseEnter={() => !readonly && setHoverValue(index + 1)}
            onMouseLeave={() => !readonly && setHoverValue(null)}
            onClick={() => !readonly && onChange?.(index + 1)}
            className='text-amber-500 text-shadow-none leading-none focus:outline-none'
            style={{ fontSize: sizeMap[size], lineHeight: 1 }}
            aria-label={`Estrella ${index + 1}`}
            disabled={readonly}
          >
            {icon}
          </button>
        );
      })}
      <span className='text-sm text-stone-500'>({displayed.toFixed(1)})</span>
    </div>
  );
}
