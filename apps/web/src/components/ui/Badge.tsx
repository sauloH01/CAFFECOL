interface BadgeProps {
  children: React.ReactNode;
  variant?: 'amber' | 'green' | 'blue' | 'red' | 'stone';
  size?: 'sm' | 'md';
}

const variants: Record<Required<BadgeProps>['variant'], string> = {
  amber: 'bg-amber-100 text-amber-700',
  green: 'bg-emerald-100 text-emerald-700',
  blue: 'bg-sky-100 text-sky-700',
  red: 'bg-red-100 text-red-700',
  stone: 'bg-stone-100 text-stone-700',
};

const sizes: Record<Required<BadgeProps>['size'], string> = {
  sm: 'text-[10px] px-2 py-0.5',
  md: 'text-xs px-2.5 py-0.5',
};

export default function Badge({ children, variant = 'stone', size = 'md' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
}
