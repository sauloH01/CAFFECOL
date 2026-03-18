'use client';

import { SelectHTMLAttributes } from 'react';
import clsx from 'clsx';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export default function Select({ label, options, error, className, value, onChange, ...props }: SelectProps) {
  return (
    <div className='flex flex-col gap-1'>
      {label && <label className='text-sm font-medium text-stone-700'>{label}</label>}
      <div className='relative'>
        <select
          value={value}
          onChange={onChange}
          className={clsx(
            'w-full rounded-lg border bg-white px-4 py-2.5 appearance-none text-stone-900 transition-all duration-150',
            error ? 'border-red-500 focus:ring-red-500' : 'border-stone-300 focus:ring-2 focus:ring-amber-500',
            className,
          )}
          {...props}
        >
          <option value=''>{props.placeholder || 'Selecciona una opción'}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-stone-500'>⌄</span>
      </div>
      {error && <span className='text-xs text-red-600'>{error}</span>}
    </div>
  );
}
