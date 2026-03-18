'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/hooks/useToast';

type Frequency = 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY';
type PlanId = 'EXPLORER' | 'ENTHUSIAST' | 'CONNOISSEUR';

type SubscriptionStatus = 'ACTIVE' | 'PAUSED' | 'CANCELLED';

interface PlanDefinition {
  id: PlanId;
  name: string;
  price: string;
  badge?: string;
  description: string;
  features: string[];
}

interface SubscriptionData {
  id: string;
  plan: PlanId;
  frequency: Frequency;
  status: SubscriptionStatus;
  nextDelivery: string;
}

const PLANS: PlanDefinition[] = [
  {
    id: 'EXPLORER',
    name: '🌱 Explorer',
    price: '$19/mes',
    description: '1 bolsa, café especialidad, IA matching, QR trazabilidad, envío gratis',
    features: ['1 bolsa', 'Café de especialidad', 'Matching con IA', 'QR de trazabilidad', 'Envío gratis'],
  },
  {
    id: 'ENTHUSIAST',
    name: '🔥 Enthusiast',
    badge: 'MÁS POPULAR',
    price: '$29/mes',
    description: '2 bolsas, cafés premium, todo Explorer + guía preparación + ofertas exclusivas',
    features: ['2 bolsas', 'Cafés premium', 'Todo Explorer', 'Guía de preparación', 'Ofertas exclusivas'],
  },
  {
    id: 'CONNOISSEUR',
    name: '💎 Connoisseur',
    price: '$45/mes',
    description: '2 bolsas, micro-lotes, todo Enthusiast + video origen + acceso anticipado',
    features: ['2 bolsas', 'Micro-lotes', 'Todo Enthusiast', 'Video de origen', 'Acceso anticipado'],
  },
];

const FREQUENCIES: { id: Frequency; label: string }[] = [
  { id: 'WEEKLY', label: 'Semanal' },
  { id: 'BIWEEKLY', label: 'Quincenal' },
  { id: 'MONTHLY', label: 'Mensual' },
];

const FAQS = [
  { question: '¿Puedo cambiar de plan en cualquier momento?', answer: 'Sí, puedes cambiar tu plan y frecuencia desde tu perfil en cualquier momento. Solo se aplica en la próxima renovación.' },
  { question: '¿Cómo funciona la entrega y la trazabilidad?', answer: 'Recibirás un tracking por correo y un QR de trazabilidad para ver el origen de tu café y el proceso por lote.' },
  { question: '¿Puedo pausar y reanudar mi suscripción?', answer: 'Sí, puedes pausar la suscripción y reanudarla desde tu panel. No hay cargos adicionales por pausa.' },
  { question: '¿Se pueden aplicar descuentos adicionales?', answer: 'Los suscriptores tienen ofertas exclusivas y descuentos en coffees y accesorios durante la vigencia del plan.' },
];

export default function SubscriptionsPage() {
  const [frequency, setFrequency] = useState<Frequency>('MONTHLY');
  const [subscription, setSubscription] = useState<SubscriptionData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [actionModal, setActionModal] = useState<'pause' | 'cancel' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const { isLoggedIn } = useAuthStore();
  const router = useRouter();
  const { showToast } = useToast();

  const fetchSubscription = useCallback(async () => {
    if (!isLoggedIn) {
      setSubscription(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.get('/subscriptions/me');
      setSubscription(res.data);
    } catch (err) {
      const maybeErr = err as { response?: { status?: number; data?: { message?: string } } };
      if (maybeErr.response?.status === 404) {
        setSubscription(null);
      } else {
        setError('No se pudo cargar tu suscripción. Por favor inicia sesión o intenta de nuevo.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  const subscribeToPlan = async (planId: PlanId) => {
    if (!isLoggedIn) {
      router.push('/auth/login');
      return;
    }

    try {
      setIsProcessing(true);
      await api.post('/subscriptions', { plan: planId, frequency, stripeSubId: '' });
      showToast('Suscripción creada con éxito', 'success');
      await fetchSubscription();
    } catch (err) {
      const maybeErr = err as { response?: { data?: { message?: string } } };
      const message = maybeErr.response?.data?.message || 'Error al crear la suscripción';
      showToast(message, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubscriptionAction = async (type: 'pause' | 'cancel') => {
    if (!subscription) return;
    setActionModal(null);
    setIsProcessing(true);

    try {
      const endpoint = type === 'pause' ? '/subscriptions/me/pause' : '/subscriptions/me/cancel';
      await api.post(endpoint);

      showToast(`Suscripción ${type === 'pause' ? 'pausada' : 'cancelada'} con éxito`, 'success');
      await fetchSubscription();
    } catch (err) {
      console.error(err);
      showToast('No se pudo actualizar la suscripción', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResume = async () => {
    if (!subscription) return;
    setIsProcessing(true);

    try {
      await api.post('/subscriptions/me/resume');
      showToast('Suscripción reanudada con éxito', 'success');
      await fetchSubscription();
    } catch (err) {
      console.error(err);
      showToast('No se pudo reanudar la suscripción', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const statusColor = useMemo(() => {
    if (!subscription) return 'bg-stone-200 text-stone-700';
    if (subscription.status === 'ACTIVE') return 'bg-emerald-100 text-emerald-700';
    if (subscription.status === 'PAUSED') return 'bg-amber-100 text-amber-700';
    return 'bg-red-100 text-red-700';
  }, [subscription]);

  if (isLoading) {
    return <div className="p-10 text-center">Cargando suscripción...</div>;
  }

  if (error) {
    return <div className="p-10 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold">Café increíble en tu puerta</h1>
        <p className="text-stone-600 mt-3">Elige tu plan y recibe café especial todos los meses.</p>
      </header>

      <div className="flex justify-center gap-2 mb-8">
        {FREQUENCIES.map((option) => {
          const active = option.id === frequency;
          return (
            <button
              key={option.id}
              onClick={() => setFrequency(option.id)}
              className={`px-4 py-2 rounded-full font-medium ${active ? 'bg-amber-700 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {subscription ? (
        <section className="bg-white border border-stone-200 rounded-2xl p-6 mb-10">
          <h2 className="text-2xl font-bold mb-4">Tu suscripción actual</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <p className="text-stone-500">Plan</p>
              <p className="font-semibold text-lg">{subscription.plan}</p>
            </div>
            <div>
              <p className="text-stone-500">Frecuencia</p>
              <p className="font-semibold text-lg">{subscription.frequency === 'WEEKLY' ? 'Semanal' : subscription.frequency === 'BIWEEKLY' ? 'Quincenal' : 'Mensual'}</p>
            </div>
            <div>
              <p className="text-stone-500">Próxima entrega</p>
              <p className="font-semibold text-lg">{new Date(subscription.nextDelivery).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>

          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}>{subscription.status}</span>

          <div className="mt-6 flex flex-wrap gap-3">
            {subscription.status === 'PAUSED' && (
              <Button variant="primary" disabled={isProcessing} onClick={handleResume}>
                Reanudar
              </Button>
            )}
            <Button variant="outline" disabled={isProcessing || subscription.status !== 'ACTIVE'} onClick={() => setActionModal('pause')}>
              Pausar
            </Button>
            <Button variant="secondary" disabled={isProcessing || subscription.status === 'CANCELLED'} onClick={() => setActionModal('cancel')}>
              Cancelar
            </Button>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {PLANS.map((plan) => {
            const isPopular = plan.id === 'ENTHUSIAST';
            return (
              <article
                key={plan.id}
                className={`rounded-2xl border p-6 bg-white shadow-sm transition-all ${isPopular ? 'ring-2 ring-amber-500 scale-100 md:scale-105' : 'border-stone-200'} ${isProcessing ? 'opacity-70 pointer-events-none' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  {plan.badge ? <span className="text-xs font-bold uppercase px-2 py-1 bg-amber-100 text-amber-800 rounded-full">{plan.badge}</span> : null}
                </div>
                <p className="text-stone-600 mt-2">{plan.description}</p>
                <p className="text-3xl font-extrabold text-amber-700 mt-4">{plan.price}</p>

                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-stone-700">
                      <Check className="h-4 w-4 text-emerald-500 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="mt-6 w-full" onClick={() => void subscribeToPlan(plan.id)}>
                  Suscribirme
                </Button>
              </article>
            );
          })}
        </section>
      )}

      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-4">Preguntas frecuentes</h2>
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const open = openFaqIndex === index;
            return (
              <div key={faq.question} className="border border-stone-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(open ? null : index)}
                  className="w-full text-left px-4 py-3 flex items-center justify-between"
                >
                  <span className="font-semibold text-stone-800">{faq.question}</span>
                  <span className="text-amber-700">{open ? '–' : '+'}</span>
                </button>
                {open ? <div className="px-4 pb-4 text-stone-600">{faq.answer}</div> : null}
              </div>
            );
          })}
        </div>
      </section>

      <Modal
        isOpen={actionModal !== null}
        onClose={() => setActionModal(null)}
        title={actionModal === 'pause' ? 'Confirmar pausa' : 'Confirmar cancelación'}
      >
        <p className="text-stone-700 mb-4">
          {actionModal === 'pause'
            ? '¿Estás seguro de que quieres pausar tu suscripción? Puedes reactivarla más tarde.'
            : '¿Estás seguro de que quieres cancelar tu suscripción? Esto no se puede deshacer desde aquí.'}
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setActionModal(null)}>
            Volver
          </Button>
          <Button
            onClick={() => actionModal && handleSubscriptionAction(actionModal)}
            disabled={!actionModal || isProcessing}
          >
            {actionModal === 'pause' ? 'Confirmar pausa' : 'Confirmar cancelación'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
