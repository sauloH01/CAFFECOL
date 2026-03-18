"use client";

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Button from '@/components/ui/Button';
import CoffeeCard from '@/components/coffee/CoffeeCard';
import api from '@/lib/api';
import { Coffee } from '@/types';
import { QrCode, MapPin, ShieldCheck, Globe, ArrowRight, Zap } from 'lucide-react';

// --- COMPONENTES DINÁMICOS ---
const OriginMap = dynamic(
  () => import('@/components/coffee/OriginMap').then((mod) => mod.default),
  { 
    ssr: false,
    loading: () => <div className="h-full w-full bg-stone-800 animate-pulse rounded-[2rem]" />
  }
);

// PASO 4: Componente Contador Animado con Intersection Observer
function StatCounter({ label, value, suffix = "" }: { label: string, value: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        clearInterval(timer);
        setCount(value);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, hasStarted]);

  return (
    <div 
      className="text-center p-8 border border-white/10 rounded-[2.5rem] bg-white/5 backdrop-blur-sm transition-all hover:bg-white/10"
      onMouseEnter={() => setHasStarted(true)} // Backup por si no scrollean
      onPointerOver={() => setHasStarted(true)}
      ref={(el) => {
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) setHasStarted(true);
        }, { threshold: 0.5 });
        observer.observe(el);
      }}
    >
      <div className="text-5xl md:text-6xl font-black text-amber-500 mb-2 tracking-tighter">
        {count}{suffix}
      </div>
      <div className="text-xs md:text-sm font-bold text-stone-400 uppercase tracking-[0.2em]">{label}</div>
    </div>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState<Coffee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // PASO 1: Conexión Real al API
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        // Intentamos traer los destacados, si falla traemos los primeros 8
        const { data } = await api.get('/products/featured').catch(() => api.get('/products?limit=8'));
        setFeatured(Array.isArray(data) ? data : (data?.data || []));
      } catch (err) {
        console.error("API Error:", err);
        setError('No pudimos conectar con el origen. Reintenta en un momento.');
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const demoCoffee = useMemo(() => featured[0] || null, [featured]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-24">
      
      {/* --- HERO SECTION --- */}
      <header className="flex flex-col items-center text-center py-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-6 animate-bounce">
          <Zap size={14} fill="currentColor" /> NUEVA COSECHA DISPONIBLE
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-stone-900 tracking-tighter leading-[0.9]">
          Tu café, <br /> 
          <span className="text-amber-700 italic font-serif">sin secretos.</span>
        </h1>
        <p className="mt-8 text-xl text-stone-600 max-w-2xl leading-relaxed">
          Especialidad tostada con precisión, rastreada con <strong>Blockchain</strong> y seleccionada por <strong>IA</strong>.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-5">
          <Link href="/cafes">
            <Button size="lg" className="px-10 py-7 text-lg shadow-2xl shadow-amber-900/30 rounded-2xl">Explorar Catálogo</Button>
          </Link>
          <Link href="/quiz">
            <Button size="lg" variant="secondary" className="px-10 py-7 text-lg border-2 rounded-2xl">Encontrar mi Perfil</Button>
          </Link>
        </div>
      </header>

      {/* --- PASO 4: SECCIÓN CONTADORES (Fondo Piedra Oscura) --- */}
      <section className="py-12 px-6 bg-stone-900 rounded-[3rem] shadow-inner border border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <StatCounter label="Cafés Especiales" value={30} suffix="+" />
          <StatCounter label="Países Origen" value={3} />
          <StatCounter label="Trazabilidad" value={100} suffix="%" />
          <StatCounter label="Impacto Pago" value={5} suffix="x" />
        </div>
      </section>

      {/* --- TRAZABILIDAD (EXPERIENCIA PREMIUM) --- */}
      <section className="relative overflow-hidden bg-stone-900 rounded-[4rem] p-8 md:p-20 text-white shadow-2xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-bold tracking-widest uppercase">
              <Globe size={16} /> Tecnología de Origen
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Sigue el rastro desde <br />la finca a tu taza.
            </h2>

            <div className="grid gap-8">
              <FeatureItem 
                icon={<MapPin className="text-amber-500" />}
                title="Geolocalización Real"
                desc="Nuestros productores registran cada cosecha con coordenadas GPS exactas."
              />
              <FeatureItem 
                icon={<ShieldCheck className="text-green-500" />}
                title="Blockchain Hashing"
                desc="Cada lote genera un certificado inmutable. Transparencia radical garantizada."
              />
            </div>

            <Link href={demoCoffee ? `/trace/${demoCoffee.id}` : "/cafes"} className="group flex items-center gap-3 text-amber-500 font-bold text-lg">
              Ver trazabilidad en vivo 
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="relative h-[500px] w-full group">
            <div className="absolute inset-0 bg-amber-600/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="relative h-full border-[12px] border-stone-800 rounded-[3rem] overflow-hidden shadow-2xl">
              <OriginMap 
                lat={demoCoffee?.latitude || 2.44} 
                lng={demoCoffee?.longitude || -76.60} 
                farmName={demoCoffee?.producer?.farmName || "Finca Demo"} 
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-stone-900/80 backdrop-blur-xl rounded-2xl border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-amber-500 uppercase tracking-tighter">Lote Verificado</p>
                    <p className="text-lg font-medium">{demoCoffee?.originRegion || 'Cauca'}, CO</p>
                  </div>
                  <QrCode size={32} className="text-white/40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRODUCTOS DESTACADOS --- */}
      <section>
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-black text-stone-900 tracking-tight">Cosechas Recientes</h2>
          <div className="h-1 flex-grow mx-8 border-b border-stone-200 hidden md:block" />
          <Link href="/cafes" className="text-stone-400 hover:text-amber-700 font-bold transition-colors">Ver todo</Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(n => <div key={n} className="h-96 bg-stone-100 animate-pulse rounded-3xl" />)}
          </div>
        ) : error ? (
          <div className="p-12 text-center bg-red-50 rounded-3xl border border-red-100">
            <p className="text-red-600 font-bold">{error}</p>
            <Button variant="secondary" className="mt-4" onClick={() => window.location.reload()}>Reintentar</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {featured.slice(0, 8).map(coffee => <CoffeeCard key={coffee.id} coffee={coffee} />)}
          </div>
        )}
      </section>

      <footer className="pt-20 pb-10 text-center border-t border-stone-200">
        <p className="text-stone-400 text-sm">© 2026 KAFÉ. Hecho con ❤️ para el mundo del café.</p>
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-5 group">
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 h-fit group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold mb-1">{title}</h3>
        <p className="text-stone-400 leading-snug">{desc}</p>
      </div>
    </div>
  );
}