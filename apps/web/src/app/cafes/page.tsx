'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { Search } from 'lucide-react';
import CoffeeCard from '@/components/coffee/CoffeeCard';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import Pagination from '@/components/ui/Pagination';
import api from '@/lib/api';
import { Coffee } from '@/types';

const ORIGINS = ['Colombia', 'Ethiopia', 'Guatemala', 'Brazil', 'Kenya', 'Peru'];
const PROCESSES = ['WASHED', 'NATURAL', 'HONEY', 'ANAEROBIC'];
const ROAST_OPTIONS = ['ALL', 'LIGHT', 'MEDIUM', 'DARK'];

export default function CafesPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [origins, setOrigins] = useState<string[]>([]);
  const [processes, setProcesses] = useState<string[]>([]);
  const [roast, setRoast] = useState('ALL');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);

  const [products, setProducts] = useState<Coffee[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const urlSearch = searchParams.get('search') ?? '';
    const urlOrigins = searchParams.getAll('origin');
    const urlProcesses = searchParams.getAll('process');
    const urlRoast = searchParams.get('roast') ?? 'ALL';
    const urlMinPrice = searchParams.get('minPrice') ?? '';
    const urlMaxPrice = searchParams.get('maxPrice') ?? '';
    const urlSortBy = searchParams.get('sortBy') ?? 'createdAt';
    const urlOrder = (searchParams.get('order') as 'asc' | 'desc') || 'desc';
    const urlPage = Number(searchParams.get('page') ?? '1');

    setSearch(urlSearch);
    setOrigins(urlOrigins);
    setProcesses(urlProcesses);
    setRoast(ROAST_OPTIONS.includes(urlRoast) ? urlRoast : 'ALL');
    setMinPrice(urlMinPrice);
    setMaxPrice(urlMaxPrice);
    setSortBy(urlSortBy);
    setOrder(urlOrder);
    setPage(urlPage >= 1 ? urlPage : 1);
  }, [searchParams]);

  const syncUrl = (state?: {
    search?: string;
    origins?: string[];
    processes?: string[];
    roast?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
    order?: 'asc' | 'desc';
    page?: number;
  }) => {
    const qSearch = state?.search ?? search;
    const qOrigins = state?.origins ?? origins;
    const qProcesses = state?.processes ?? processes;
    const qRoast = state?.roast ?? roast;
    const qMin = state?.minPrice ?? minPrice;
    const qMax = state?.maxPrice ?? maxPrice;
    const qSortBy = state?.sortBy ?? sortBy;
    const qOrder = state?.order ?? order;
    const qPage = state?.page ?? page;

    const params = new URLSearchParams();
    if (qSearch) params.set('search', qSearch);
    qOrigins.forEach((origin) => params.append('origin', origin));
    qProcesses.forEach((proc) => params.append('process', proc));
    if (qRoast && qRoast !== 'ALL') params.set('roast', qRoast);
    if (qMin) params.set('minPrice', qMin);
    if (qMax) params.set('maxPrice', qMax);
    if (qSortBy) params.set('sortBy', qSortBy);
    if (qOrder) params.set('order', qOrder);
    if (qPage > 1) params.set('page', String(qPage));

    const query = params.toString();
    router.replace(`/cafes${query ? `?${query}` : ''}`, { scroll: false });
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);

      if (origins.length) {
        // API supports only one origin; send all as repeated (backend may process first)
        origins.forEach((origin) => params.append('origin', origin));
      }

      if (processes.length) {
        processes.forEach((proc) => params.append('process', proc));
      }

      if (roast !== 'ALL') params.set('roast', roast);
      if (minPrice) params.set('minPrice', String(Math.round(Number(minPrice) * 100)));
      if (maxPrice) params.set('maxPrice', String(Math.round(Number(maxPrice) * 100)));

      params.set('sortBy', sortBy);
      params.set('order', order);
      params.set('page', String(page));
      params.set('limit', '12');

      const url = `/products?${params.toString()}`;
      const response = await api.get(url);
      const payload = response.data;
      const incomingProducts: Coffee[] = payload.data || [];
      setProducts(incomingProducts);
      setTotalPages(payload.totalPages || Math.max(1, Math.ceil(((payload.total || incomingProducts.length) || 0) / 12)));
      setPage(payload.page || 1);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error('Error Detallado:', err.response?.data || err.message);
      } else {
        console.error('Error Detallado:', err);
      }
      setError('No se pudo cargar el catálogo. Intenta recargar la página.');
      setProducts([]);
      setTotalPages(1);
      setPage(1);
    } finally {
      setLoading(false);
    }
  }, [search, origins, processes, roast, minPrice, maxPrice, sortBy, order, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, search, origins, processes, roast, minPrice, maxPrice, sortBy, order, page]);

  const filteredProducts = useMemo(() => {
    let current = [...products];

    if (origins.length) {
      current = current.filter((coffee) => origins.includes(coffee.originCountry));
    }

    if (processes.length) {
      current = current.filter((coffee) => processes.includes(coffee.process));
    }

    if (roast !== 'ALL') {
      current = current.filter((coffee) => coffee.roastLevel === roast);
    }

    return current;
  }, [products, origins, processes, roast]);

  const applyFilters = () => {
    setPage(1);
    syncUrl({ page: 1 });
    fetchProducts();
  };

  const clearFilters = () => {
    setSearch('');
    setOrigins([]);
    setProcesses([]);
    setRoast('ALL');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('createdAt');
    setOrder('desc');
    setPage(1);
    syncUrl({
      search: '',
      origins: [],
      processes: [],
      roast: 'ALL',
      minPrice: '',
      maxPrice: '',
      sortBy: 'createdAt',
      order: 'desc',
      page: 1,
    });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    syncUrl({ page: nextPage });
  };

  const hitsText = `${filteredProducts.length} cafés encontrados`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-stone-900">Catálogo de Cafés</h1>
        <p className="text-sm text-stone-500 mt-2">Filtra, ordena y encuentra tu taza perfecta.</p>
      </div>

      <div className="mb-4 flex items-center justify-between gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg border border-stone-300 bg-white px-4 py-2 font-medium text-stone-700 hover:bg-stone-50"
        >
          Filtros
        </button>
        <span className="text-sm text-stone-600">{hitsText}</span>
      </div>

      <div className="lg:flex gap-6">
        <aside className="hidden lg:block w-72 shrink-0 bg-white border border-stone-200 rounded-2xl p-4">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-stone-700">Buscar</label>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nombre, origen..."
                  className="w-full rounded-lg border border-stone-300 bg-white py-2 pl-10 pr-3 text-sm text-stone-700 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-stone-700">Origen</div>
              <div className="mt-2 space-y-2">
                {ORIGINS.map((item) => (
                  <label key={item} className="flex items-center gap-2 text-sm text-stone-700">
                    <input
                      type="checkbox"
                      checked={origins.includes(item)}
                      onChange={() => {
                        const next = origins.includes(item)
                          ? origins.filter((i) => i !== item)
                          : [...origins, item];
                        setOrigins(next);
                        setPage(1);
                        syncUrl({ origins: next, page: 1 });
                      }}
                      className="h-4 w-4 rounded border-stone-300"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-stone-700">Proceso</div>
              <div className="mt-2 space-y-2">
                {PROCESSES.map((item) => (
                  <label key={item} className="flex items-center gap-2 text-sm text-stone-700">
                    <input
                      type="checkbox"
                      checked={processes.includes(item)}
                      onChange={() => {
                        const next = processes.includes(item)
                          ? processes.filter((i) => i !== item)
                          : [...processes, item];
                        setProcesses(next);
                        setPage(1);
                        syncUrl({ processes: next, page: 1 });
                      }}
                      className="h-4 w-4 rounded border-stone-300"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-stone-700">Tueste</div>
              <div className="mt-2 space-y-2">
                {ROAST_OPTIONS.map((item) => (
                  <label key={item} className="flex items-center gap-2 text-sm text-stone-700">
                    <input
                      type="radio"
                      name="roast"
                      value={item}
                      checked={roast === item}
                      onChange={() => {
                        setRoast(item);
                        setPage(1);
                        syncUrl({ roast: item, page: 1 });
                      }}
                      className="h-4 w-4 rounded border-stone-300"
                    />
                    {item === 'ALL' ? 'Todos' : item}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold text-stone-700">Precio (USD)</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  value={minPrice}
                  onChange={(e) => {
                    setMinPrice(e.target.value);
                    setPage(1);
                    syncUrl({ minPrice: e.target.value, page: 1 });
                  }}
                  placeholder="Mín"
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  min={0}
                  value={maxPrice}
                  onChange={(e) => {
                    setMaxPrice(e.target.value);
                    setPage(1);
                    syncUrl({ maxPrice: e.target.value, page: 1 });
                  }}
                  placeholder="Máx"
                  className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-stone-700">Ordenar</label>
              <select
                value={`${sortBy}-${order}`}
                onChange={(e) => {
                  const [newSort, newOrder] = e.target.value.split('-') as [string, 'asc' | 'desc'];
                  setSortBy(newSort);
                  setOrder(newOrder);
                  setPage(1);
                  syncUrl({ sortBy: newSort, order: newOrder, page: 1 });
                }}
                className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
              >
                <option value="createdAt-desc">Más nuevos</option>
                <option value="price-asc">Precio ↑</option>
                <option value="price-desc">Precio ↓</option>
                <option value="scoreSca-desc">Rating</option>
                <option value="relevance-desc">Relevancia</option>
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="w-full rounded-lg bg-stone-100 px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-200"
            >
              Limpiar filtros
            </button>
          </div>
        </aside>

        <main className="flex-1">
          <div className="hidden md:flex items-center justify-between mb-4">
            <span className="text-sm text-stone-600">{hitsText}</span>
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg border border-stone-300 px-3 py-1 text-sm text-stone-600 hover:bg-stone-50"
            >
              Limpiar filtros
            </button>
          </div>

          {loading ? (
            <LoadingSkeleton type="card" count={8} />
          ) : error ? (
            <EmptyState
              title="Error cargando cafés"
              description="No pudimos traer los datos. Intenta recargar la página."
              actionLabel="Reintentar"
              onAction={fetchProducts}
            />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              title="No encontramos cafés"
              description="Ajusta los filtros para ver más resultados."
              actionLabel="Limpiar filtros"
              onAction={clearFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((coffee) => (
                  <CoffeeCard key={coffee.id} coffee={coffee} />
                ))}
              </div>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          )}
        </main>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="relative ml-auto h-full w-80 bg-white p-4 overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Filtros</h2>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="text-stone-500 hover:text-stone-700"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-stone-700">Buscar</label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar..."
                    className="w-full rounded-lg border border-stone-300 py-2 pl-10 pr-3 text-sm text-stone-700"
                  />
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-stone-700">Origen</div>
                <div className="mt-2 space-y-2">
                  {ORIGINS.map((item) => (
                    <label key={item} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={origins.includes(item)}
                        onChange={() => {
                          const next = origins.includes(item)
                            ? origins.filter((i) => i !== item)
                            : [...origins, item];
                          setOrigins(next);
                        }}
                        className="h-4 w-4 rounded border-stone-300"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-stone-700">Proceso</div>
                <div className="mt-2 space-y-2">
                  {PROCESSES.map((item) => (
                    <label key={item} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={processes.includes(item)}
                        onChange={() => {
                          const next = processes.includes(item)
                            ? processes.filter((i) => i !== item)
                            : [...processes, item];
                          setProcesses(next);
                        }}
                        className="h-4 w-4 rounded border-stone-300"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-stone-700">Tueste</div>
                <div className="mt-2 space-y-2">
                  {ROAST_OPTIONS.map((item) => (
                    <label key={item} className="flex items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="roast-mobile"
                        value={item}
                        checked={roast === item}
                        onChange={() => setRoast(item)}
                        className="h-4 w-4 rounded border-stone-300"
                      />
                      {item === 'ALL' ? 'Todos' : item}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-stone-700">Precio</div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={0}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Mín"
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Máx"
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setMobileOpen(false);
                  }}
                  className="flex-1 rounded-lg border border-stone-300 px-4 py-2 text-sm font-semibold"
                >
                  Limpiar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    applyFilters();
                    setMobileOpen(false);
                  }}
                  className="flex-1 rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white"
                >
                  Aplicar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
