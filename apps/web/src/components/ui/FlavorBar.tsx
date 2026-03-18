interface FlavorBarProps {
  label: string;
  value: number;
  color?: string;
}

export default function FlavorBar({ label, value, color = '#d97706' }: FlavorBarProps) {
  const normalized = Math.min(100, Math.max(0, value));

  return (
    <div className='grid grid-cols-[auto_1fr_auto] items-center gap-2'>
      <span className='text-sm text-stone-700'>{label}</span>
      <div className='h-2 w-full overflow-hidden rounded-full bg-stone-200'>
        <div className='h-full rounded-full' style={{ width: `${normalized}%`, backgroundColor: color }} />
      </div>
      <span className='text-xs text-stone-500'>{normalized}%</span>
    </div>
  );
}
