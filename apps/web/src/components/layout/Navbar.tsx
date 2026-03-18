'use client';

import { useEffect, useState } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartStore'; // Usamos el store directamente
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/lib/utils';

export default function Navbar() {
  const router = useRouter();
  
  // Seleccionamos los datos directamente de Zustand para reactividad inmediata
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const { isLoggedIn, user, logout, setToken, setUser } = useAuthStore();

  const [isBadgeAnimated, setIsBadgeAnimated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Efecto de pulso al cambiar items
  useEffect(() => {
    if (totalItems > 0) {
      setIsBadgeAnimated(true);
      const timeout = setTimeout(() => setIsBadgeAnimated(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [totalItems]);

  useEffect(() => {
    setHydrated(true);
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('kafe_token');
      const rawUser = localStorage.getItem('kafe_user');
      if (token) setToken(token);
      if (rawUser) {
        try { setUser(JSON.parse(rawUser)); } catch { setUser(null); }
      }
    }
  }, [setToken, setUser]);

  if (!hydrated) return <div className="h-20 bg-white border-b border-stone-100" />;

  const userName = user ? `${user.firstName}` : 'Cuenta';

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex justify-between items-center h-20">
          
          <NextLink href="/" className="group">
            <span className="text-2xl font-black tracking-tighter text-stone-900 group-hover:text-amber-700 transition-colors">
              KAFÉ<span className="text-amber-600">.</span>
            </span>
          </NextLink>

          <div className="hidden md:flex items-center bg-stone-100/50 p-1 rounded-full border border-stone-200">
            <NextLink href="/cafes" className="px-6 py-2 text-xs uppercase font-bold tracking-widest text-stone-500 hover:text-stone-900 hover:bg-white rounded-full transition-all">Catálogo</NextLink>
            <NextLink href="/quiz" className="px-6 py-2 text-xs uppercase font-bold tracking-widest text-stone-500 hover:text-stone-900 hover:bg-white rounded-full transition-all">Quiz</NextLink>
            <NextLink href="/subscriptions" className="px-6 py-2 text-xs uppercase font-bold tracking-widest text-stone-500 hover:text-stone-900 hover:bg-white rounded-full transition-all">Suscripciones</NextLink>
          </div>

          <div className="flex items-center gap-3">
            {/* CARRITO: Escucha a Zustand directamente */}
            <NextLink 
              href="/cart" 
              className="group flex items-center gap-3 pl-3 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-full hover:border-amber-800 hover:bg-white transition-all shadow-sm"
            >
              <div className="relative">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-stone-600 group-hover:text-amber-800 transition-colors">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {totalItems > 0 && (
                  <span className={`absolute -top-2 -right-2 bg-amber-800 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white transition-transform ${isBadgeAnimated ? 'scale-125' : 'scale-100'}`}>
                    {totalItems}
                  </span>
                )}
              </div>
              <div className="flex flex-col items-start leading-none border-l border-stone-200 pl-3">
                <span className="text-[9px] uppercase font-bold text-stone-400">Total</span>
                <span className="text-sm font-black text-stone-900">{formatPrice(totalPrice)}</span>
              </div>
            </NextLink>

            {isLoggedIn ? (
              <div className="relative">
                <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 pl-2 pr-4 py-1.5 bg-stone-900 rounded-full text-white">
                  <div className="w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center text-stone-900 font-bold text-xs">{userName[0]}</div>
                  <span className="text-xs font-bold hidden sm:block">{userName}</span>
                </button>
                {isOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white border border-stone-200 rounded-2xl shadow-xl py-2 z-[60]">
                    <NextLink href="/profile" className="block px-4 py-2 text-sm text-stone-600 hover:bg-stone-50">👤 Perfil</NextLink>
                    <button onClick={() => { logout(); router.push('/'); }} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 border-t mt-1">🚪 Salir</button>
                  </div>
                )}
              </div>
            ) : (
              <NextLink href="/auth/login" className="bg-stone-900 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-amber-800 transition-all">Entrar</NextLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}