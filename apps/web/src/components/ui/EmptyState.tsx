interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export default function EmptyState({ icon = '☕', title, description, actionLabel, actionHref, onAction }: EmptyStateProps) {
  return (
    <div className='flex min-h-[60vh] w-full flex-col items-center justify-center border border-dashed border-stone-200 bg-white p-8 text-center rounded-2xl'>
      <div className='mb-4 text-6xl'>{icon}</div>
      <h3 className='text-2xl font-bold text-stone-800'>{title}</h3>
      {description && <p className='mt-2 text-sm text-stone-500'>{description}</p>}
      {(actionLabel || actionHref || onAction) && (
        <div className='mt-5'>
          {actionHref ? (
            <a href={actionHref} className='rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800'>
              {actionLabel}
            </a>
          ) : (
            <button
              type='button'
              onClick={onAction}
              className='rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800'
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
