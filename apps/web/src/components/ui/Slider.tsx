interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  label?: string;
  showValue?: boolean;
  onChange: (value: number) => void;
}

export default function Slider({ min, max, step = 1, value, label, showValue = true, onChange }: SliderProps) {
  return (
    <div className='space-y-2'>
      {label && (
        <div className='flex items-center justify-between text-sm text-stone-700'>
          <span>{label}</span>
          {showValue && <span className='text-xs text-stone-500'>{value}</span>}
        </div>
      )}
      <input
        type='range'
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className='w-full accent-amber-700'
      />
      <div className='flex justify-between text-xs text-stone-500'>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
