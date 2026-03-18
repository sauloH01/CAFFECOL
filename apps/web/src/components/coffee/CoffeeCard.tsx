"use client";

import Image from 'next/image';
import { Coffee, CartItem } from '@/types';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import TraceabilityQR from './TraceabilityQR'; 
import { toast } from 'sonner'; // Importante para el feedback visual

interface CoffeeCardProps {
  coffee: Coffee;
}

export default function CoffeeCard({ coffee }: CoffeeCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const imageUrl = coffee.imageUrl || '/placeholder-coffee.jpg';

  const handleAdd = () => {
    // 1. Usamos un ID compuesto para evitar duplicados en el store
    const grindType = 'whole_bean'; 
    const itemId = `${coffee.id}-${grindType}`;

    const item: CartItem = {
      id: itemId, 
      product: coffee,
      quantity: 1,
      grindType: grindType,
    };

    // 2. Ejecutamos la acción del store
    addItem(item);
    
    // 3. Notificación al usuario
    toast.success(`${coffee.name} agregado`, {
      description: "Añadido a tu selección de origen.",
      duration: 2000,
      position: 'bottom-right',
    });
  };

  return (
    <div className="group rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-stone-100">
      
      {/* Image + QR Overlay (Mantenemos tu lógica visual intacta) */}
      <div className="relative h-56 bg-stone-100 overflow-hidden">
        <Image
          src={imageUrl}
          alt={coffee.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
        
        {/* SCA Score Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-bold text-amber-800 z-10">
          {coffee.scoreSca} pts
        </div>

        {/* QR Overlay: Aparece al hacer Hover */}
        <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 z-20">
          <TraceabilityQR productId={coffee.id} size={120} />
          <p className="text-white text-[10px] mt-2 font-medium uppercase tracking-tighter text-center">
            Escanea para trazabilidad
          </p>
        </div>
      </div>

      {/* Info del Producto */}
      <div className="p-5">
        <div className="text-xs text-amber-600 font-medium uppercase tracking-wide">
          {coffee.originCountry} · {coffee.originRegion}
        </div>
        <h3 className="mt-1 text-lg font-bold text-stone-800">{coffee.name}</h3>
        <p className="mt-1 text-sm text-stone-500 line-clamp-2">{coffee.description}</p>

        {/* Flavor Notes (Tus notas originales) */}
        <div className="mt-3 flex flex-wrap gap-1">
          {coffee.flavorNotes?.slice(0, 3).map((note) => (
            <span
              key={note}
              className="text-[10px] font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full uppercase"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Price + Action (Integración final con el Store) */}
        <div className="mt-4 flex items-center justify-between border-t border-stone-50 pt-4">
          <div>
            <span className="text-2xl font-bold text-stone-800">
              {formatPrice(coffee.priceCents)}
            </span>
            <span className="text-[10px] text-stone-400 ml-1 uppercase font-bold">
              / {coffee.weightGrams}g
            </span>
          </div>
          <Button
            size="sm"
            className="rounded-xl px-6 bg-stone-900 hover:bg-amber-800 shadow-sm active:scale-95 transition-all text-xs font-black uppercase tracking-widest"
            onClick={handleAdd}
          >
            Agregar
          </Button>
        </div>
      </div>
    </div>
  );
}