'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link'; // ✅ Corregido: Link debe venir de next/link
import Image from 'next/image'; // ✅ Corregido: Image debe venir de next/image
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/lib/utils';
import api from '@/lib/api';
import { Loader2, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, setItems } = useCartStore();
  const totalPrice = useCartStore((s) => s.totalPrice());
  const { isLoggedIn, logout } = useAuthStore();
  const [loading, setLoading] = useState(true);

  // Memorizamos la carga para evitar re-renderizados innecesarios
  const loadCartFromServer = useCallback(async () => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await api.get('/cart');
      
      // Lógica de Sincronización Refactorizada: 
      // Solo sobreescribimos el estado local si el servidor tiene datos reales.
      // Esto evita que un carrito vacío en la DB borre lo que el usuario agregó localmente.
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        setItems(res.data);
      } 
      
    } catch (err: any) {
      console.error("Error cargando carrito:", err);
      if (err.response?.status === 401) logout();
      toast.error("No pudimos sincronizar tu carrito");
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, setItems, logout]);

  useEffect(() => {
    loadCartFromServer();
  }, [loadCartFromServer]);

  if (loading) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-amber-800" size={48} />
      <p className="font-black text-stone-400 uppercase tracking-widest text-xs">Sincronizando selección...</p>
    </div>
  );

  if (items.length === 0) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="bg-stone-100 p-8 rounded-[3rem] mb-8">
        <ShoppingBag size={64} className="text-stone-300" />
      </div>
      <h1 className="text-4xl font-black text-stone-900 mb-4 tracking-tighter">Tu carrito está ligero</h1>
      <p className="text-stone-500 mb-10 max-w-sm font-medium">Parece que aún no has seleccionado ningún origen para tu próxima taza.</p>
      
      {/* Link corregido con la importación de next/link */}
      <Link href="/cafes" className="bg-stone-900 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-amber-800 transition-all shadow-xl shadow-stone-200">
        Explorar Catálogo
      </Link>
    </div>
  );

  const shippingCost = totalPrice > 100000 ? 0 : 12000;
  const finalTotal = totalPrice + shippingCost;

  return (
    <div className="bg-[#faf9f6] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl font-black text-stone-900 tracking-tighter">Mi Carrito</h1>
          <p className="text-stone-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-2 text-balance">
            Revisa tu selección antes del tostado artesanal
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            {items.map((item) => (
              <div key={`${item.id}-${item.grindType}`} className="bg-white border border-stone-100 p-6 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 shadow-sm hover:shadow-md transition-all">
                <div className="h-32 w-32 bg-stone-50 rounded-[1.5rem] overflow-hidden flex-shrink-0 border border-stone-100 relative">
                  {/* Usamos Image de Next.js para optimización o img con onError como fallback */}
                  <img 
                    src={item.product.imageUrl || '/placeholder-coffee.jpg'} 
                    alt={item.product.name} 
                    className="h-full w-full object-cover"
                    onError={(e) => { e.currentTarget.src = '/placeholder-coffee.jpg' }}
                  />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-black text-stone-900 leading-tight">{item.product.name}</h3>
                  <p className="text-stone-400 text-xs font-bold uppercase tracking-widest mt-1">
                    {item.grindType} • {item.product.originRegion}
                  </p>
                  
                  <div className="mt-6 flex items-center justify-center md:justify-start gap-6">
                    <div className="flex items-center bg-stone-50 rounded-2xl p-1 border border-stone-100">
                      <button 
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} 
                        className="p-2 hover:bg-white hover:text-amber-800 rounded-xl transition-colors"
                      >
                        <Minus size={18}/>
                      </button>
                      <span className="w-10 text-center font-black text-stone-900">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                        className="p-2 hover:bg-white hover:text-amber-800 rounded-xl transition-colors"
                      >
                        <Plus size={18}/>
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => { removeItem(item.id); toast.error("Producto eliminado"); }} 
                      className="group flex items-center gap-2 text-stone-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={20} />
                      <span className="text-[10px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity">Eliminar</span>
                    </button>
                  </div>
                </div>

                <div className="text-right md:min-w-[120px]">
                  <p className="text-2xl font-black text-stone-900">{formatPrice(item.product.priceCents * item.quantity)}</p>
                  <p className="text-[10px] text-stone-400 font-bold uppercase mt-1">
                    {formatPrice(item.product.priceCents)} c/u
                  </p>
                </div>
              </div>
            ))}
            
            <div className="pt-4">
                <button onClick={clearCart} className="text-[10px] font-black text-stone-400 hover:text-red-600 uppercase tracking-widest pl-4 transition-colors">
                  Vaciar carrito de compras
                </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-stone-900 text-white rounded-[3rem] p-10 sticky top-28 shadow-2xl shadow-stone-300">
              <h2 className="text-2xl font-black mb-8 italic">Resumen de Orden</h2>
              
              <div className="space-y-4 border-b border-white/10 pb-8">
                <div className="flex justify-between text-stone-400 font-bold text-sm uppercase tracking-tighter">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-stone-400 font-bold text-sm uppercase tracking-tighter">
                  <span>Envío Estimado</span>
                  <span className={shippingCost === 0 ? "text-emerald-400 font-black" : "text-white"}>
                    {shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>

              <div className="pt-8 mb-10">
                <div className="flex justify-between items-end">
                  <span className="text-stone-400 font-black text-xs uppercase tracking-[0.2em]">Total Final</span>
                  <span className="text-4xl font-black text-amber-500 tracking-tighter">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Link corregido con la importación de next/link */}
              <Link 
                href="/checkout" 
                className="w-full bg-white text-stone-900 py-6 rounded-2xl font-black text-center flex items-center justify-center gap-3 hover:bg-amber-500 hover:text-white transition-all group shadow-lg"
              >
                CONTINUAR AL PAGO 
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>

              <div className="mt-8 flex items-center gap-3 text-[10px] text-stone-500 font-bold uppercase tracking-widest justify-center">
                <ShieldCheck size={16} className="text-emerald-600" /> 
                Transacción Encriptada
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}