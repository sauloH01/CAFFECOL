'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Package, ArrowRight, Download } from 'lucide-react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center py-20 px-6">
      <div className="max-w-md w-full text-center">
        <div className="relative mb-10">
          <div className="absolute inset-0 bg-emerald-100 scale-150 blur-3xl rounded-full opacity-50" />
          <div className="relative bg-white w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto shadow-xl">
            <CheckCircle2 size={48} className="text-emerald-500" />
          </div>
        </div>

        <h1 className="text-5xl font-black text-stone-900 tracking-tighter mb-4">¡Tostado en camino!</h1>
        <p className="text-stone-500 font-medium mb-10 leading-relaxed">
          Tu pago ha sido procesado con éxito. Pronto recibirás un correo con los detalles del tueste y la trazabilidad.
        </p>

        <div className="bg-white border border-stone-100 rounded-[2.5rem] p-8 mb-10 shadow-sm">
          <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.3em] mb-2">Número de Pedido</p>
          <p className="text-xl font-black text-stone-900 mb-6">#ORD-{orderId?.slice(-6).toUpperCase()}</p>
          
          <div className="flex flex-col gap-3">
            <Link href="/profile/orders" className="bg-stone-900 text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber-800 transition-all">
              <Package size={16} /> Ver mis pedidos
            </Link>
            <button className="flex items-center justify-center gap-2 py-4 font-black text-xs uppercase tracking-widest text-stone-400 hover:text-stone-900 transition-colors">
              <Download size={16} /> Descargar Factura
            </button>
          </div>
        </div>

        <Link href="/cafes" className="group flex items-center justify-center gap-2 font-black text-xs uppercase tracking-[0.2em] text-amber-800">
          Seguir Explorando Orígenes <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center">Cargando confirmación...</div>}>
      <SuccessContent />
    </Suspense>
  );
}