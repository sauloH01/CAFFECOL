'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { 
  ShieldCheck, 
  MapPin, 
  CreditCard, 
  ChevronRight, 
  Plus, 
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY || '');

// --- Formulario de Pago con Stripe ---
function CheckoutForm({ total, selectedAddressId }: { total: number; selectedAddressId: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const clearCart = useCartStore((s) => s.clearCart);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !selectedAddressId) return;

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    try {
      setIsProcessing(true);
      const orderRes = await api.post('/orders', { addressId: selectedAddressId });
      const { order, paymentIntentClientSecret } = orderRes.data;

      const result = await stripe.confirmCardPayment(paymentIntentClientSecret, {
        payment_method: { card: cardElement },
      });

      if (result.error) {
        toast.error(result.error.message);
      } else if (result.paymentIntent?.status === 'succeeded') {
        clearCart();
        router.push(`/checkout/success?orderId=${order.id}`);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error en el pago');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-stone-50 p-6 rounded-[2rem] border border-stone-200/60">
        <div className="flex items-center gap-2 mb-4 text-stone-900 font-black text-xs uppercase tracking-widest">
          <CreditCard size={16} className="text-amber-700" />
          Detalles de Tarjeta
        </div>
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
          <CardElement options={{ 
            style: { base: { fontSize: '16px', color: '#1c1917', '::placeholder': { color: '#a8a29e' } } } 
          }} />
        </div>
      </div>
      
      <button
        disabled={isProcessing}
        className="w-full bg-stone-900 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-amber-800 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
      >
        {isProcessing ? <Loader2 className="animate-spin" /> : `CONFIRMAR Y PAGAR ${formatPrice(total)}`}
      </button>
      
      <p className="text-[10px] text-stone-400 text-center font-bold uppercase tracking-widest flex items-center justify-center gap-2">
        <ShieldCheck size={14} className="text-emerald-600" /> Encriptación SSL de 256 bits
      </p>
    </form>
  );
}

// --- Página Principal ---
export default function CheckoutPage() {
  const { items, totalPrice } = useCartStore();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const router = useRouter();

  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [loadingAddresses, setLoadingAddresses] = useState(true);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ street: '', city: '', state: '', country: 'Colombia', postalCode: '' });

  const total = totalPrice() + (totalPrice() > 100000 ? 0 : 12000);

  const fetchAddresses = useCallback(async () => {
    try {
      setLoadingAddresses(true);
      const res = await api.get('/users/me/addresses');
      setAddresses(res.data || []);
      if (res.data?.length > 0 && !selectedAddressId) {
        setSelectedAddressId(res.data[0].id);
      }
    } catch (err) { console.error(err); } 
    finally { setLoadingAddresses(false); }
  }, [selectedAddressId]);

  useEffect(() => {
    if (!isLoggedIn) router.push('/auth/login');
    else fetchAddresses();
  }, [isLoggedIn, fetchAddresses, router]);

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/users/me/addresses', addressForm);
      toast.success("Dirección guardada");
      setShowAddressForm(false);
      await fetchAddresses();
      setSelectedAddressId(res.data.id);
    } catch (err) { toast.error("Error al guardar dirección"); }
  };

  if (items.length === 0) return null; // El router redirigirá o el CartPage ya lo hace

  return (
    <div className="bg-[#faf9f6] min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-black text-stone-900 tracking-tighter">Finalizar Compra</h1>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="text-xs font-black uppercase text-amber-800">Carrito</span>
            <ChevronRight size={14} className="text-stone-300" />
            <span className="text-xs font-black uppercase text-stone-900 underline underline-offset-4">Pago</span>
            <ChevronRight size={14} className="text-stone-300" />
            <span className="text-xs font-black uppercase text-stone-300">Éxito</span>
          </div>
        </header>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            
            {/* Sección de Direcciones */}
            <section className="bg-white border border-stone-100 rounded-[3rem] p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-black text-stone-900 flex items-center gap-3">
                  <MapPin className="text-amber-800" /> Dirección de Envío
                </h2>
                {!showAddressForm && (
                  <button 
                    onClick={() => setShowAddressForm(true)}
                    className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-amber-800 hover:text-stone-900 transition-colors"
                  >
                    <Plus size={14} /> Nueva Dirección
                  </button>
                )}
              </div>

              {showAddressForm ? (
                <form onSubmit={handleAddAddress} className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
                  <input placeholder="Calle y Número" className="col-span-2 p-4 rounded-xl border border-stone-200 bg-stone-50 font-medium outline-none focus:ring-2 focus:ring-amber-800" onChange={e => setAddressForm({...addressForm, street: e.target.value})} required />
                  <input placeholder="Ciudad" className="p-4 rounded-xl border border-stone-200 bg-stone-50 font-medium outline-none" onChange={e => setAddressForm({...addressForm, city: e.target.value})} required />
                  <input placeholder="Código Postal" className="p-4 rounded-xl border border-stone-200 bg-stone-50 font-medium outline-none" onChange={e => setAddressForm({...addressForm, postalCode: e.target.value})} required />
                  <div className="col-span-2 flex gap-3 mt-2">
                    <button type="submit" className="flex-1 bg-stone-900 text-white py-4 rounded-xl font-black text-xs uppercase">Guardar</button>
                    <button type="button" onClick={() => setShowAddressForm(false)} className="px-6 py-4 font-black text-xs uppercase text-stone-400">Cancelar</button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {loadingAddresses ? <Loader2 className="animate-spin text-stone-300 mx-auto" /> : 
                    addresses.map((addr) => (
                      <label key={addr.id} className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${selectedAddressId === addr.id ? 'border-amber-800 bg-amber-50/30' : 'border-stone-100 bg-white hover:border-stone-200'}`}>
                        <input type="radio" name="address" checked={selectedAddressId === addr.id} onChange={() => setSelectedAddressId(addr.id)} className="sr-only" />
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedAddressId === addr.id ? 'border-amber-800 bg-amber-800' : 'border-stone-200'}`}>
                          {selectedAddressId === addr.id && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <div>
                          <p className="font-black text-stone-900 text-sm">{addr.street}</p>
                          <p className="text-xs text-stone-500 font-medium">{addr.city}, {addr.state} • {addr.postalCode}</p>
                        </div>
                      </label>
                    ))
                  }
                </div>
              )}
            </section>

            {/* Sección de Pago */}
            <section className={`bg-white border border-stone-100 rounded-[3rem] p-8 shadow-sm transition-opacity ${(!selectedAddressId || showAddressForm) ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
              <Elements stripe={stripePromise}>
                <CheckoutForm total={total} selectedAddressId={selectedAddressId} />
              </Elements>
            </section>
          </div>

          {/* Resumen Lateral */}
          <aside className="lg:col-span-5 bg-white border border-stone-100 rounded-[3rem] p-8 shadow-sm sticky top-28">
            <h2 className="text-xl font-black text-stone-900 mb-6 uppercase tracking-tighter">Tu Selección</h2>
            <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-xl bg-stone-100 overflow-hidden flex-shrink-0">
                    <img src={item.product.imageUrl} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-stone-900 text-sm leading-tight">{item.product.name}</p>
                    <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">{item.quantity} x {formatPrice(item.product.priceCents)}</p>
                  </div>
                  <p className="font-black text-stone-900 text-sm">{formatPrice(item.product.priceCents * item.quantity)}</p>
                </div>
              ))}
            </div>
            
            <div className="border-t border-stone-50 pt-6 space-y-3">
              <div className="flex justify-between text-xs font-bold text-stone-400 uppercase tracking-widest">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice())}</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-stone-400 uppercase tracking-widest">
                <span>Envío</span>
                <span className="text-emerald-600 italic">Gratis</span>
              </div>
              <div className="flex justify-between items-end pt-4">
                <span className="font-black text-stone-900 uppercase text-xs tracking-widest">Total</span>
                <span className="text-3xl font-black text-amber-800 tracking-tighter">{formatPrice(total)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}