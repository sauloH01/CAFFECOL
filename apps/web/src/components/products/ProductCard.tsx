'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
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

  useEffect(() => {
    const loadCart = async () => {
      if (!isLoggedIn) { setLoading(false); return; }
      try {
        setLoading(true);
        const res = await api.get('/cart');
        // Asegúrate de que res.data sea el array de items
        if (res.data) setItems(res.data);
      } catch (err: any) {
        if (err.response?.status === 401) logout();
      } finally { setLoading(false); }
    };
    loadCart();
  }, [isLoggedIn, setItems, logout]);

  if (loading) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-amber-800" size={48} />
      <p className="font-black text-stone-400 uppercase tracking-widest text-xs">Sincronizando Carrito...</p>
    </div>
  );

  if (items.length === 0) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="bg-stone-100 p-8 rounded-[3rem] mb-8">
        <ShoppingBag size={64} className="text-stone-300" />
      </div>
      <h1 className="text-4xl font-black text-stone-900 mb-4 tracking-tighter">Tu carrito está ligero</h1>
      <p className="text-stone-500 mb-10 max-w-sm font-medium">Parece que aún no has seleccionado ningún origen para tu próxima taza.</p>
      <Link href="/cafes" className="bg-stone-900 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-amber-800 transition-all shadow-xl shadow-stone-200">
        Explorar Catálogo
      </Link>
    </div>
  );

  const shippingCost = totalPrice > 100000 ? 0 : 12000; // Envío gratis sobre 100k
  const finalTotal = totalPrice + shippingCost;

  return (
    <div className="bg-[#faf9f6] min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl font-black text-stone-900 tracking-tighter">Mi Carrito</h1>
          <p className="text-stone-400 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Revisa tu selección antes del tostado</p>
        </header>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Lista de Productos */}
          <div className="lg:col-span-8 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white border border-stone-100 p-6 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-32 w-32 bg-stone-50 rounded-[1.5rem] overflow-hidden flex-shrink-0">
                  <img src={item.product.imageUrl || '/placeholder-coffee.jpg'} alt={item.product.name} className="h-full w-full object-cover" />
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-black text-stone-900">{item.product.name}</h3>
                  <p className="text-stone-400 text-xs font-bold uppercase tracking-tight">{item.grindType} • {item.product.originRegion}</p>
                  <div className="mt-4 flex items-center justify-center md:justify-start gap-4">
                    <div className="flex items-center bg-stone-50 rounded-xl p-1 border border-stone-100">
                      <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="p-2 hover:text-amber-800"><Minus size={16}/></button>
                      <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:text-amber-800"><Plus size={16}/></button>
                    </div>
                    <button onClick={() => { removeItem(item.id); toast.error("Producto eliminado"); }} className="text-stone-300 hover:text-red-500 transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-black text-stone-900">{formatPrice(item.product.priceCents * item.quantity)}</p>
                  <p className="text-[10px] text-stone-400 font-bold uppercase">{formatPrice(item.product.priceCents)} c/u</p>
                </div>
              </div>
            ))}
            
            <button onClick={clearCart} className="text-xs font-black text-stone-400 hover:text-stone-900 uppercase tracking-widest pl-4">
              Vaciar carrito
            </button>
          </div>

          {/* Resumen de Compra */}
          <div className="lg:col-span-4">
            <div className="bg-stone-900 text-white rounded-[3rem] p-10 sticky top-28 shadow-2xl shadow-stone-300">
              <h2 className="text-2xl font-black mb-8 italic">Resumen</h2>
              
              <div className="space-y-4 border-b border-white/10 pb-8">
                <div className="flex justify-between text-stone-400 font-bold text-sm">
                  <span>Subtotal</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-stone-400 font-bold text-sm">
                  <span>Envío</span>
                  <span className={shippingCost === 0 ? "text-emerald-500" : ""}>
                    {shippingCost === 0 ? 'GRATIS' : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>

              <div className="pt-8 mb-10">
                <div className="flex justify-between items-end">
                  <span className="text-stone-400 font-black text-xs uppercase tracking-widest">Total Final</span>
                  <span className="text-4xl font-black text-amber-500 tracking-tighter">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <Link href="/checkout" className="w-full bg-white text-stone-900 py-6 rounded-2xl font-black text-center flex items-center justify-center gap-3 hover:bg-amber-500 hover:text-white transition-all group">
                CONTINUAR AL PAGO <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>

              <div className="mt-8 flex items-center gap-3 text-[10px] text-stone-500 font-bold uppercase tracking-tighter justify-center">
                <ShieldCheck size={16} className="text-emerald-600" /> Pago 100% Protegido
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}