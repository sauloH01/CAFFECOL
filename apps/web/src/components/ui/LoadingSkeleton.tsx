import clsx from 'clsx';

interface LoadingSkeletonProps {
  type?: 'card' | 'list' | 'detail';
  count?: number;
}

export default function LoadingSkeleton({ type = 'card', count = 1 }: LoadingSkeletonProps) {
  const items = Array.from({ length: count });

  if (type === 'list') {
    return (
      <div className='space-y-4'>
        {items.map((_, index) => (
          <div key={index} className='flex gap-4 items-center animate-pulse bg-white border border-stone-200 rounded-xl p-4'>
            <div className='h-16 w-16 rounded-lg bg-stone-200' />
            <div className='flex-1 space-y-2'>
              <div className='h-4 w-3/4 rounded bg-stone-200' />
              <div className='h-3 w-1/2 rounded bg-stone-200' />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {items.map((_, index) => (
        <div key={index} className={clsx('rounded-2xl bg-white border border-stone-200 p-4 animate-pulse', type === 'detail' ? 'col-span-1' : '')}>
          <div className='h-48 w-full rounded-2xl bg-stone-200' />
          <div className='mt-4 space-y-2'>
            <div className='h-4 w-3/4 rounded bg-stone-200' />
            <div className='h-4 w-1/2 rounded bg-stone-200' />
            <div className='h-4 w-1/4 rounded bg-stone-200' />
          </div>
        </div>
      ))}
    </div>
  );
}
