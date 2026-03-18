'use client';
import { ShieldCheck, ExternalLink, Info } from 'lucide-react';

export default function BlockchainBadge({ hash = '0x8f3c...9a41b' }: { hash?: string }) {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-4 group transition-all hover:shadow-md">
      <div className="bg-emerald-500 p-2 rounded-full text-white relative">
        {/* Animación de pulso para dar sensación de "En vivo" */}
        <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20"></div>
        <ShieldCheck size={24} className="relative z-10" />
      </div>
      
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center gap-2">
          <p className="text-xs font-bold text-emerald-800 uppercase tracking-tighter">
            Registro Inmutable Verificado
          </p>
          <div className="relative flex items-center group/tooltip cursor-help">
            <Info size={14} className="text-emerald-600" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-stone-900 text-white text-[10px] rounded-lg opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-50 text-center">
              Este lote está anclado a un registro criptográfico que garantiza que no ha sido alterado.
            </div>
          </div>
        </div>
        <p className="text-[10px] font-mono text-emerald-600 truncate mt-0.5">
          HASH: {hash}
        </p>
      </div>

      <a 
        href={`https://etherscan.io/tx/${hash}`} 
        target="_blank" 
        rel="noreferrer"
        className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-emerald-200 text-[10px] font-bold text-emerald-600 hover:bg-emerald-50 hover:border-emerald-300 transition-colors"
      >
        Ver en Explorador <ExternalLink size={12} />
      </a>
    </div>
  );
}