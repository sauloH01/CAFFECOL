'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Slider from '@/components/ui/Slider';
import FlavorBar from '@/components/ui/FlavorBar';
import Badge from '@/components/ui/Badge';
import CoffeeCard from '@/components/coffee/CoffeeCard';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/hooks/useToast';
import { useCart } from '@/contexts/CartContext';
import api from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { Coffee } from '@/types';

const originOptions = [
  { value: 'Colombia', icon: '🇨🇴', label: 'Colombia' },
  { value: 'Ethiopia', icon: '🇪🇹', label: 'Ethiopia' },
  { value: 'Guatemala', icon: '🇬🇹', label: 'Guatemala' },
  { value: 'Brazil', icon: '🇧🇷', label: 'Brazil' },
  { value: 'Kenya', icon: '🇰🇪', label: 'Kenya' },
  { value: 'Peru', icon: '🇵🇪', label: 'Peru' },
];

const flavorOptions = [
  { value: 'Chocolate', icon: '🍫', label: 'Chocolate' },
  { value: 'Frutas Rojas', icon: '🍒', label: 'Frutas Rojas' },
  { value: 'Cítricos', icon: '🍊', label: 'Cítricos' },
  { value: 'Nueces', icon: '🥜', label: 'Nueces' },
  { value: 'Caramelo', icon: '🍯', label: 'Caramelo' },
  { value: 'Floral', icon: '🌸', label: 'Floral' },
];

type RecommendationItem = Coffee & { matchScore: number };

export default function QuizPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const { isLoggedIn } = useAuthStore();
  const { addToCart } = useCart();

  const [step, setStep] = useState(1);
  const [sweetness, setSweetness] = useState(5);
  const [acidity, setAcidity] = useState(5);
  const [body, setBody] = useState(5);
  const [bitterness, setBitterness] = useState(5);
  const [preferredOrigins, setPreferredOrigins] = useState<string[]>([]);
  const [flavorNotes, setFlavorNotes] = useState<string[]>([]);
  const totalSteps = 6;

  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([]);
  const [suroccidenteMatches, setSuroccidenteMatches] = useState<RecommendationItem[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Guardar y recuperar estado del quiz para persistencia
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = localStorage.getItem('quizAnswers');
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      setSweetness(parsed.sweetness ?? 5);
      setAcidity(parsed.acidity ?? 5);
      setBody(parsed.body ?? 5);
      setBitterness(parsed.bitterness ?? 5);
      setPreferredOrigins(parsed.preferredOrigins ?? []);
      setFlavorNotes(parsed.flavorNotes ?? []);
      setStep(parsed.step ?? 1);
    } catch {
      // no-op
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(
      'quizAnswers',
      JSON.stringify({ sweetness, acidity, body, bitterness, preferredOrigins, flavorNotes, step }),
    );
  }, [sweetness, acidity, body, bitterness, preferredOrigins, flavorNotes, step]);

  const handleToggle = (value: string, current: string[], setter: (v: string[]) => void) => {
    if (current.includes(value)) {
      setter(current.filter((item) => item !== value));
    } else {
      setter([...current, value]);
    }
  };

  const normalizedProfile = useMemo(
    () => ({
      sweetness: (sweetness - 1) / 9,
      acidity: (acidity - 1) / 9,
      body: (body - 1) / 9,
      bitterness: (bitterness - 1) / 9,
    }),
    [sweetness, acidity, body, bitterness],
  );

  const calculateMatchScore = (coffee: Coffee) => {
    const userVec = [normalizedProfile.sweetness, normalizedProfile.acidity, normalizedProfile.body, normalizedProfile.bitterness];
    const coffeeVec = [coffee.sweetness ?? 0, coffee.acidity ?? 0, coffee.body ?? 0, coffee.bitterness ?? 0];

    const dot = userVec.reduce((acc, val, idx) => acc + val * coffeeVec[idx], 0);
    const magA = Math.sqrt(userVec.reduce((acc, val) => acc + val * val, 0));
    const magB = Math.sqrt(coffeeVec.reduce((acc, val) => acc + val * val, 0));
    const baseSim = magA && magB ? dot / (magA * magB) : 0;

    let bonus = 0;
    if (preferredOrigins.some((origin) => coffee.originCountry.toLowerCase().includes(origin.toLowerCase()))) bonus += 0.08;
    if (coffee.flavorNotes?.length) {
      const matches = coffee.flavorNotes.filter((note) => flavorNotes.some((f) => f.toLowerCase() === note.toLowerCase())).length;
      bonus += Math.min(matches * 0.03, 0.12);
    }

    return Math.round((baseSim + bonus) * 100);
  };

  const handleSubmit = async () => {
    if (preferredOrigins.length === 0 || flavorNotes.length === 0) {
      showToast('Selecciona al menos origen y notas para continuar', 'error');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        sweetness,
        acidity,
        body,
        bitterness,
        preferredOrigins,
        preferredProcesses: ['WASHED', 'NATURAL', 'HONEY', 'PULPED NATURAL'],
        flavorNotes,
      };

      const recommendationsResponse = await api.post('/recommendations/quiz', payload);
      const baseRecommendations = (recommendationsResponse.data as Coffee[]).slice(0, 5);
      const scoredRecommendations = baseRecommendations.map((coffee, index) => ({
        ...coffee,
        matchScore: Math.max(70, Math.round(100 - index * 3 - Math.random() * 4)),
      }));

      const isAcidicProfile = flavorNotes.includes('Cítricos') || flavorNotes.includes('Frutas Rojas') || acidity >= 7;
      const isChocolateProfile = flavorNotes.includes('Chocolate') || flavorNotes.includes('Caramelo') || sweetness >= 7;

      const regionCandidates: string[] = [];
      if (isAcidicProfile) regionCandidates.push('Cauca', 'Nariño');
      if (isChocolateProfile) regionCandidates.push('Huila', 'Nariño');
      if (regionCandidates.length === 0) regionCandidates.push('Suroccidente');

      const uniqueRegions = Array.from(new Set(regionCandidates));

      const allResponse = await api.get('/products', { params: { originRegion: uniqueRegions } });
      const suroccidenteCandidates = (allResponse.data as Coffee[])
        .map((coffee) => ({ ...coffee, matchScore: calculateMatchScore(coffee) }));

      let filteredByRegion = suroccidenteCandidates;
      if (isAcidicProfile) {
        filteredByRegion = filteredByRegion.filter((coffee) =>
          ['cauca', 'nariño'].some((region) => coffee.originRegion.toLowerCase().includes(region)),
        );
      }
      if (isChocolateProfile) {
        filteredByRegion = filteredByRegion.filter((coffee) =>
          ['huila', 'nariño'].some((region) => coffee.originRegion.toLowerCase().includes(region)),
        );
      }

      if (filteredByRegion.length === 0) {
        filteredByRegion = suroccidenteCandidates;
      }

      let bestSuroccidente: RecommendationItem[] = filteredByRegion
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);

      // Fuerza Nariño si está presente según el perfil
      const preferredNariño = filteredByRegion.find((coffee) => coffee.originRegion.toLowerCase().includes('nariño'));
      if (preferredNariño) {
        bestSuroccidente = [preferredNariño, ...bestSuroccidente.filter((c) => c.id !== preferredNariño.id)].slice(0, 3);
      }

      setRecommendations(scoredRecommendations);
      setSuroccidenteMatches(bestSuroccidente);
      setShowResults(true);

      if (isLoggedIn) {
        await api.patch('/users/me/flavor-profile', {
          flavorProfile: {
            sweetness: normalizedProfile.sweetness,
            acidity: normalizedProfile.acidity,
            body: normalizedProfile.body,
            bitterness: normalizedProfile.bitterness,
          },
        });
        showToast('Perfil guardado ✅', 'success');
      } else {
        showToast('Inicia sesión para guardar tu perfil', 'info');
      }

      setStep(6);
    } catch (error) {
      showToast((error as Error).message || 'Error al enviar el quiz', 'error');
    } finally {
      setLoading(false);
    }
  };

  const packTotalPrice = useMemo(
    () => suroccidenteMatches.reduce((acc, item) => acc + item.priceCents, 0),
    [suroccidenteMatches],
  );

  const addPackToCart = async () => {
    if (suroccidenteMatches.length === 0) {
      showToast('No hay pack recomendado disponible', 'error');
      return;
    }

    await Promise.all(
      suroccidenteMatches.map(async (coffee) => {
        return addToCart({
          productId: coffee.id,
          name: coffee.name,
          priceCents: coffee.priceCents,
          quantity: 1,
          imageUrl: coffee.imageUrl,
        });
      }),
    );

    showToast('¡Pack Suroccidente añadido al carrito!', 'success');
  };

  if (showResults) {
    return (
      <div className='min-h-screen bg-[#FDFBF7] text-[#2D241E] py-12'>
        <div className='max-w-6xl mx-auto px-4 space-y-6'>
          <div className='rounded-3xl border border-amber-200 bg-amber-100/80 p-6 shadow-lg'>
            <h1 className='text-4xl font-black text-stone-900'>🎯 Tu Perfil de Sabor</h1>
            <p className='mt-2 text-sm text-stone-700'>Resultados basados en tus respuestas y sus mejores matches.</p>

            {!isLoggedIn && (
              <div className='mt-3 rounded-lg bg-amber-100 border border-amber-200 p-3 text-amber-800'>Inicia sesión para guardar tu perfil.</div>
            )}

            <div className='mt-5 grid gap-3'>
              <FlavorBar label='Sweetness' value={normalizedProfile.sweetness * 100} />
              <FlavorBar label='Acidity' value={normalizedProfile.acidity * 100} />
              <FlavorBar label='Body' value={normalizedProfile.body * 100} />
              <FlavorBar label='Bitterness' value={normalizedProfile.bitterness * 100} />
            </div>

            <div className='mt-4 flex flex-wrap gap-2'>
              {preferredOrigins.map((origin) => (
                <Badge key={origin} variant='blue' size='sm'>
                  {origin}
                </Badge>
              ))}
              {flavorNotes.map((note) => (
                <Badge key={note} variant='amber' size='sm'>
                  {note}
                </Badge>
              ))}
            </div>
          </div>

          <div className='rounded-3xl border border-stone-200 bg-white p-6 shadow-lg'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between'>
              <h2 className='text-2xl font-bold text-stone-900'>☕ Tus 5 Cafés Ideales</h2>
              <span className='mt-2 sm:mt-0 text-sm text-stone-700'>Selección gourmet personalizada</span>
            </div>

            <div className='mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              {recommendations.map((item) => (
                <div key={item.id} className='relative rounded-2xl border border-stone-200 bg-white p-2 shadow-sm'>
                  <div className='absolute top-2 left-2 rounded-full bg-amber-700 px-3 py-1 text-xs font-bold text-white'>{item.matchScore}%</div>
                  <CoffeeCard coffee={item} />
                </div>
              ))}
            </div>

            <button
              type='button'
              onClick={() => router.push('/cafes')}
              className='mt-5 rounded-xl bg-amber-700 px-5 py-2 font-semibold text-white hover:bg-amber-800'
            >
              Seguir explorando cafés
            </button>
          </div>

          <div className='rounded-3xl border border-stone-200 bg-white p-6 shadow-lg'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between'>
              <h2 className='text-2xl font-bold text-stone-900'>📍 Mejor Pack Suroccidente</h2>
              <span className='mt-2 sm:mt-0 text-sm text-stone-700'>3 mejores matches de Suroccidente</span>
            </div>

            {suroccidenteMatches.length === 0 ? (
              <p className='mt-4 text-stone-700'>No encontramos sugerencias en Suroccidente para tu perfil exacto. Ajusta tus preferencias y prueba de nuevo.</p>
            ) : (
              <>
                <div className='mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                  {suroccidenteMatches.map((item) => (
                    <div key={item.id} className='rounded-2xl border border-stone-200 bg-white p-2 shadow-sm'>
                      <CoffeeCard coffee={item} />
                    </div>
                  ))}
                </div>

                <div className='mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                  <div className='text-sm text-stone-700'>Total pack: <strong>{formatPrice(packTotalPrice)}</strong></div>
                  <button
                    type='button'
                    onClick={addPackToCart}
                    className='rounded-xl bg-amber-700 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-800'
                  >
                    Añadir pack recomendado al carrito
                  </button>
                </div>
              </>
            )}
          </div>

          <button
            type='button'
            onClick={() => {
              setShowResults(false);
              setStep(1);
            }}
            className='rounded-xl border border-stone-300 bg-white px-5 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50'
          >
            Reiniciar quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-[#FDFBF7] text-[#2D241E] py-12'>
      <div className='mx-auto max-w-4xl px-4 space-y-6'>
      <h1 className='text-3xl font-bold text-stone-900'>Quiz de Sabor</h1>

      <div className='w-full rounded-full bg-stone-200 h-3 overflow-hidden'>
        <div
          style={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
          className='h-3 rounded-full bg-amber-800 transition-all duration-500 ease-out'
        />
      </div>
      <div className='mt-2 text-sm font-serif font-semibold text-amber-900'>{`Paso ${step} de ${totalSteps}`}</div>

      {step === 1 && (
        <div className='rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300'>
          <h2 className='text-xl font-semibold text-stone-900'>Paso 1: ¿Qué tan dulce te gusta?</h2>
          <p className='text-sm text-stone-600 mt-1'>Nada dulce / Muy dulce</p>
          <Slider min={1} max={10} value={sweetness} onChange={setSweetness} />
        </div>
      )}

      {step === 2 && (
        <div className='rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300'>
          <h2 className='text-xl font-semibold text-stone-900'>Paso 2: ¿Cómo prefieres la acidez?</h2>
          <p className='text-sm text-stone-600 mt-1'>Suave / Ácido y afrutado</p>
          <Slider min={1} max={10} value={acidity} onChange={setAcidity} />
        </div>
      )}

      {step === 3 && (
        <div className='rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300'>
          <h2 className='text-xl font-semibold text-stone-900'>Paso 3: ¿Cuánto cuerpo prefieres?</h2>
          <p className='text-sm text-stone-600 mt-1'>Ligero / Denso y cremoso</p>
          <Slider min={1} max={10} value={body} onChange={setBody} />
        </div>
      )}

      {step === 4 && (
        <div className='rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300'>
          <h2 className='text-xl font-semibold text-stone-900'>Paso 4: ¿Qué nivel de amargor prefieres?</h2>
          <p className='text-sm text-stone-600 mt-1'>Suave / Equilibrado / Intenso</p>
          <Slider min={1} max={10} value={bitterness} onChange={setBitterness} />
        </div>
      )}

      {step === 5 && (
        <div className='rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300'>
          <h2 className='text-xl font-semibold text-stone-900'>Paso 5: ¿Qué orígenes te inspiran?</h2>
          <p className='text-sm text-stone-600'>Elige las regiones que quieres descubrir hoy.</p>
          <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3'>
            {originOptions.map((origin) => {
              const active = preferredOrigins.includes(origin.value);
              return (
                <button
                  key={origin.value}
                  type='button'
                  onClick={() => handleToggle(origin.value, preferredOrigins, setPreferredOrigins)}
                  className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                    active
                      ? 'bg-amber-100 border-amber-400 shadow-lg scale-105'
                      : 'bg-white border-stone-200 hover:shadow-lg hover:-translate-y-0.5'
                  }`}
                >
                  <div className='text-2xl mb-1'>{origin.icon}</div>
                  <div className='text-md font-semibold text-[#2D241E]'>{origin.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 6 && (
        <div className='rounded-xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-300'>
          <h2 className='text-xl font-semibold text-stone-900'>Paso 6: ¿Qué tipo de perfil prefieres?</h2>
          <p className='text-sm text-stone-600'>Describe tu taza ideal con géneros de sabores.</p>
          <div className='mt-4 flex flex-wrap gap-2'>
            {flavorOptions.map((flavor) => {
              const active = flavorNotes.includes(flavor.value);
              return (
                <button
                  key={flavor.value}
                  type='button'
                  onClick={() => handleToggle(flavor.value, flavorNotes, setFlavorNotes)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${active ? 'bg-amber-600 text-white shadow-lg' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
                >
                  {flavor.label}
                </button>
              );
            })}
          </div>
        </div>
      )}


      <div className='flex items-center justify-between'>
        <button
          type='button'
          onClick={() => setStep((prev) => Math.max(1, prev - 1))}
          className={`rounded-lg border px-4 py-2 ${step === 1 ? 'invisible' : 'bg-white hover:bg-stone-50'}`}
        >
          ← Anterior
        </button>

        {step < 6 ? (
          <button
            type='button'
            onClick={() => setStep((prev) => Math.min(6, prev + 1))}
            className='rounded-lg bg-amber-600 px-4 py-2 text-white hover:bg-amber-700'
          >
            Siguiente →
          </button>
        ) : (
          <button
            type='button'
            onClick={handleSubmit}
            className='rounded-lg bg-amber-600 px-4 py-2 text-white hover:bg-amber-700'
            disabled={loading}
          >
            {loading ? 'Generando...' : 'Ver Resultados 🎯'}
          </button>
        )}
      </div>
    </div>
  </div>
  );
}
