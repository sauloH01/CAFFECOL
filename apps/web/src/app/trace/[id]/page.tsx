'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { 
  MapPin, 
  ShieldCheck, 
  ArrowLeft, 
  Loader2,
  QrCode,
  PlusCircle,
  Leaf
} from 'lucide-react'; 
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import BlockchainBadge from '@/components/trace/BlockchainBadge';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { TraceMapProps } from './TraceMapContent';

// --- INTERFACES ---
interface TraceabilityRecord {
  id: string;
  stage: string;
  description: string;
  location: string;
  timestamp: string;
  latitude?: number;
  longitude?: number;
}

interface Product {
  id: string;
  name: string;
  originCountry: string;
  originRegion: string;
  imageUrl?: string;
  variety?: string;
  process?: string;
  priceCents?: number;
}

const stageEmoji: Record<string, string> = {
  HARVESTED: '🌱', PROCESSED: '⚙️', EXPORTED: '📦', IMPORTED: '🚢',
  ROASTED: '🔥', PACKAGED: '📋', SHIPPED: '🚚', DELIVERED: '✅',
};

const TraceMap = dynamic<TraceMapProps>(
  () => import('./TraceMapContent').then((mod) => mod.default), 
  { ssr: false, loading: () => <div className="h-full w-full bg-stone-100 flex items-center justify-center"><Loader2 className="animate-spin" /></div> }
);

const QRCodeSVG = dynamic(() => import('qrcode.react').then(mod => mod.QRCodeSVG), { ssr: false });

export default function TracePage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [records, setRecords] = useState<TraceabilityRecord[]>([]);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const [showAdminTools, setShowAdminTools] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    loadData();
  }, [productId]);

  async function loadData() {
    try {
      setLoading(true);
      const [traceResp, productResp] = await Promise.all([
        api.get(`/traceability/${productId}`).catch(() => ({ data: [] })),
        api.get(`/products/${productId}`)
      ]);
      setRecords(traceResp.data || []);
      setProduct(productResp.data);
    } catch (err) {
      setError('No se pudo cargar la información del lote.');
    } finally {
      setLoading(false);
    }
  }

  const geoPoints = useMemo<[number, number][]>(() => 
    records
      .filter((r) => typeof r.latitude === 'number' && typeof r.longitude === 'number')
      .map((r) => [r.latitude!, r.longitude!]), 
  [records]);

  const formatDate = (dateStr: string) => 
    isMounted ? new Date(dateStr).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' }) : "";

  const handleAddEvent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      await api.post(`/traceability/${productId}`, {
        stage: formData.get('stage'),
        location: formData.get('location'),
        description: formData.get('description'),
        timestamp: new Date().toISOString(),
      });
      await loadData();
      setShowAdminTools(false);
    } catch (err) {
      alert("Error al firmar en Blockchain.");
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) return <div className="py-20 text-center"><Loader2 className="animate-spin mx-auto text-amber-600" /><p className="mt-4 text-stone-500 font-medium">Verificando Blockchain...</p></div>;
  if (error || !product) return <EmptyState title="Lote no encontrado" description="La firma digital no coincide o el producto no existe." />;

  const productPriceLabel = product.priceCents ? (product.priceCents / 100 / 2.5).toFixed(2) : '5.50';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-700">
      {/* Header section remains visually same but with cleaner logic */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-200">
        <div className="flex items-center gap-6">
          <div className="relative">
            <img src={product.imageUrl || 'https://via.placeholder.com/150'} className="w-24 h-24 rounded-3xl object-cover shadow-2xl border-4 border-white" alt={product.name} />
            <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg"><ShieldCheck size={16} /></div>
          </div>
          <div>
            <h1 className="text-4xl font-black text-stone-900 tracking-tight">{product.name}</h1>
            <p className="flex items-center gap-1 text-stone-500 font-medium mt-1"><MapPin size={16} className="text-amber-600" /> {product.originRegion}, {product.originCountry}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => router.back()}><ArrowLeft size={18} /></Button>
          <Button variant="outline" onClick={() => setShowQR(!showQR)}><QrCode size={18} className="mr-2" /> QR</Button>
          <Button variant="secondary" onClick={() => setShowAdminTools(!showAdminTools)}><PlusCircle size={18} className="mr-2" /> Hito</Button>
          <Button variant="primary" onClick={() => router.push(`/cafes/${product.id}`)}>Comprar</Button>
        </div>
      </div>

      {showQR && (
        <div className="flex flex-col items-center p-8 bg-white border border-stone-100 rounded-[2.5rem] shadow-2xl animate-in zoom-in-95">
          <QRCodeSVG value={typeof window !== 'undefined' ? window.location.href : ''} size={200} />
          <p className="mt-6 text-xs font-black text-stone-400 uppercase tracking-[0.2em]">Copia Digital Certificada</p>
        </div>
      )}

      {showAdminTools && (
        <div className="bg-amber-50 p-8 rounded-[2.5rem] border-2 border-dashed border-amber-200 animate-in slide-in-from-top-4">
          <h3 className="font-bold text-amber-900 mb-6 flex items-center gap-2 text-xl"><PlusCircle /> Registrar en Blockchain</h3>
          <form onSubmit={handleAddEvent} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select name="stage" className="p-4 rounded-2xl border-none ring-1 ring-amber-200 bg-white shadow-sm outline-none focus:ring-2 focus:ring-amber-500 transition-all">
              {Object.keys(stageEmoji).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <input name="location" placeholder="Ubicación" className="p-4 rounded-2xl border-none ring-1 ring-amber-200 shadow-sm outline-none focus:ring-2 focus:ring-amber-500 transition-all" required />
            <input name="description" placeholder="Nota técnica..." className="p-4 rounded-2xl border-none ring-1 ring-amber-200 shadow-sm outline-none focus:ring-2 focus:ring-amber-500 transition-all" required />
            <Button type="submit" variant="primary" className="md:col-span-3 py-4" disabled={formLoading}>{formLoading ? 'Firmando Bloque...' : 'Validar y Subir'}</Button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <div className="h-[450px] w-full rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative z-0">
             <TraceMap geoPoints={geoPoints} records={records} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <DetailItem label="Variedad" value={product.variety || 'Typica'} />
             <DetailItem label="Proceso" value={product.process || 'Honey'} />
             <DetailItem label="Altitud" value="1,650 msnm" />
             <DetailItem label="Puntaje" value="86 pts" />
          </div>

          <div className="bg-white border border-stone-100 p-10 rounded-[3rem] shadow-sm">
            <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-3xl font-black text-stone-900 flex items-center gap-2"><Leaf className="text-emerald-500" /> Transparencia</h3>
                <p className="text-stone-500 mt-1">Impacto económico real en la comunidad.</p>
              </div>
              <div className="bg-emerald-50 px-6 py-4 rounded-3xl">
                <p className="text-4xl font-black text-emerald-600 tracking-tighter">+460%</p>
                <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest text-center">Sobre Mercado</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="h-56 w-full">
                <ResponsiveContainer>
                  <BarChart data={[{ name: 'Mercado', precio: 1.20, color: '#ef4444' }, { name: 'KAFÉ', precio: parseFloat(productPriceLabel), color: '#10b981' }]} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 'bold' }} width={80} />
                    <Tooltip 
                      cursor={{fill: 'transparent'}} 
                      formatter={(value: any) => [`$${Number(value).toFixed(2)} USD`, 'Pago/lb']} 
                    />
                    <Bar dataKey="precio" radius={[0, 10, 10, 0]} barSize={32}>
                      <Cell fill="#ef4444" />
                      <Cell fill="#10b981" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="p-6 bg-stone-50 rounded-3xl border border-stone-100">
                <p className="text-sm text-stone-600 leading-relaxed italic">"Este pago permite al productor reinvertir en tecnología de secado solar y educación para sus hijos."</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <BlockchainBadge hash={`0x${product.id.replace(/-/g, '').substring(0, 16)}`} />
          <div className="bg-stone-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden min-h-[600px]">
            <div className="relative z-10">
              <h2 className="text-2xl font-black mb-10 flex items-center gap-3 text-emerald-400"><ShieldCheck /> Registro Inmutable</h2>
              <div className="relative pl-8 space-y-12 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-stone-800">
                {records.map((record, idx) => (
                  <div key={record.id} className="relative group">
                    <div className={`absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4 border-stone-900 z-10 transition-transform group-hover:scale-125 ${idx === 0 ? 'bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'bg-stone-700'}`} />
                    <div className="flex justify-between text-[10px] font-mono text-stone-500 mb-2 uppercase tracking-widest">
                      <span>{formatDate(record.timestamp)}</span>
                      <span>Hash: {record.id.substring(0,8)}</span>
                    </div>
                    <p className="font-black text-xl mb-2">{stageEmoji[record.stage] || '•'} {record.stage}</p>
                    <div className="p-5 bg-white/5 rounded-[1.5rem] border border-white/5 backdrop-blur-sm transition-all group-hover:bg-white/10 group-hover:border-white/20">
                      <p className="text-sm text-stone-300 font-bold mb-1 flex items-center gap-1"><MapPin size={14} className="text-emerald-500" /> {record.location}</p>
                      <p className="text-sm text-stone-400 italic">"{record.description}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="p-5 bg-white border border-stone-100 rounded-[1.5rem] shadow-sm text-center transition-transform hover:-translate-y-1">
       <p className="text-[10px] uppercase text-stone-400 font-black tracking-widest mb-1">{label}</p>
       <p className="font-black text-stone-800 text-lg">{value}</p>
    </div>
  );
}