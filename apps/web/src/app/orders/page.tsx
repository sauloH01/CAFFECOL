'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

interface OrderItem {
  id: string;
  product: { name: string };
  quantity: number;
  priceCents: number;
}

interface Order {
  id: string;
  status: string;
  totalCents: number;
  createdAt: string;
  address: { street: string; city: string; state: string; country: string; postalCode: string };
  items: OrderItem[];
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);

  useEffect(() => {
    if (!isLoggedIn) return;

    const loadOrders = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/orders');
        setOrders(res.data);
      } catch (error) {
        console.error(error);
        const maybeError = error as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };
      const message = maybeError.response?.data?.message ?? 'No se pudo cargar las órdenes.';
      setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className='max-w-4xl mx-auto px-4 py-16 text-center'>
        <h1 className='text-3xl font-bold'>Debes iniciar sesión para ver tus órdenes</h1>
        <Link href='/auth/login' className='mt-6 inline-block rounded-lg bg-amber-700 px-6 py-3 text-white hover:bg-amber-800'>Ir a Login</Link>
      </div>
    );
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-10'>
      <h1 className='text-3xl font-extrabold text-stone-900 mb-6'>Mis Órdenes</h1>
      {isLoading ? (
        <p>Cargando ordenes...</p>
      ) : error ? (
        <p className='text-red-600'>{error}</p>
      ) : orders.length === 0 ? (
        <p>No se encontraron órdenes. Realiza una compra para ver tu historial.</p>
      ) : (
        <div className='space-y-4'>
          {orders.map((order) => (
            <div key={order.id} className='rounded-2xl border border-stone-200 bg-white p-4'>
              <div className='flex flex-wrap justify-between gap-2 border-b border-stone-100 pb-3'>
                <span className='font-semibold'>Orden: {order.id}</span>
                <span className='text-sm text-stone-500'>{new Date(order.createdAt).toLocaleString()}</span>
              </div>
              <div className='mt-3 flex flex-wrap justify-between gap-3 text-sm text-stone-600'>
                <span>Estado: {order.status}</span>
                <span>Total: {formatPrice(order.totalCents)}</span>
              </div>
              <p className='mt-2 text-sm text-stone-600'>Entrega: {order.address.street}, {order.address.city}</p>
              <ul className='mt-3 list-disc pl-5 text-sm'>
                {order.items.map((item) => (
                  <li key={item.id}>{item.product.name} x{item.quantity} • {formatPrice(item.priceCents * item.quantity)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
