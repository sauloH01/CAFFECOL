interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <nav aria-label='Paginación' className='mt-6 flex items-center justify-center gap-2'>
      <button
        type='button'
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className='rounded border border-stone-300 px-3 py-1 text-sm text-stone-700 disabled:cursor-not-allowed disabled:opacity-50'
      >
        Prev
      </button>
      {start > 1 && (
        <button type='button' onClick={() => onPageChange(1)} className='rounded border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:bg-stone-100'>
          1
        </button>
      )}
      {start > 2 && <span className='px-2 text-stone-400'>...</span>}

      {pages.map((page) => (
        <button
          key={page}
          type='button'
          onClick={() => onPageChange(page)}
          className={`rounded px-3 py-1 text-sm ${page === currentPage ? 'bg-amber-700 text-white' : 'border border-stone-300 text-stone-700 hover:bg-stone-100'}`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {end < totalPages - 1 && <span className='px-2 text-stone-400'>...</span>}
      {end < totalPages && (
        <button type='button' onClick={() => onPageChange(totalPages)} className='rounded border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:bg-stone-100'>
          {totalPages}
        </button>
      )}

      <button
        type='button'
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className='rounded border border-stone-300 px-3 py-1 text-sm text-stone-700 disabled:cursor-not-allowed disabled:opacity-50'
      >
        Next
      </button>
    </nav>
  );
}
