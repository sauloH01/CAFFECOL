'use client';

import { forwardRef, InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, className, ...props }, ref) => (
  <div className='flex flex-col gap-1'>
    {label && <label className='text-sm font-medium text-stone-700'>{label}</label>}
    <input
      ref={ref}
      className={clsx(
        'px-4 py-2 border rounded-lg bg-white text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500',
        error ? 'border-red-400' : 'border-stone-300',
        className,
      )}
      {...props}
    />
    {error && <span className='text-xs text-red-600'>{error}</span>}
  </div>
));

Input.displayName = 'Input';

export default Input;
