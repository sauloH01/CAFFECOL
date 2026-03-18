
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Coffee, TraceabilityRecord } from "@/types";
import api from "@/lib/api";
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/store/authStore";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import RatingStars from "@/components/ui/RatingStars";
import FlavorBar from "@/components/ui/FlavorBar";
import { useCartStore } from "@/store/cartStore";
import { useToast } from "@/hooks/useToast";

type GrindType = "whole_bean" | "espresso" | "french_press" | "drip";

const grindOptions = [
  { label: "Grano entero", value: "whole_bean" },
  { label: "Espresso", value: "espresso" },
  { label: "Prensa Francesa", value: "french_press" },
  { label: "Goteo", value: "drip" },
];

const DEFAULT_LAT = 2.4419;
const DEFAULT_LNG = -76.6063;

const coffeeBeanIcon = L.divIcon({
  html: '<div style="font-size: 28px; line-height: 28px; transform: translate(-50%, -50%);">☕</div>',
  className: 'coffee-bean-icon',
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

function OriginMap({ latitude, longitude, region }: { latitude?: number | null; longitude?: number | null; region: string }) {
  const lat = latitude ?? DEFAULT_LAT;
  const lng = longitude ?? DEFAULT_LNG;
  return (
    <div className="rounded-xl overflow-hidden border border-stone-200">
      <div className="h-96 w-full">
        <MapContainer center={[lat, lng]} zoom={12} className="h-full w-full" scrollWheelZoom={false}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[lat, lng]} icon={coffeeBeanIcon}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">Origen: {region}</p>
                <p>Coordenadas: {lat.toFixed(4)}, {lng.toFixed(4)}</p>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
      <div className="p-3 bg-amber-50 text-stone-700 text-sm">
        {latitude != null && longitude != null
          ? `Coordenadas: ${lat.toFixed(5)}, ${lng.toFixed(5)}`
          : `Coordenadas por defecto: ${DEFAULT_LAT}, ${DEFAULT_LNG} (Plaza de Bolívar, Popayán)`}
      </div>
    </div>
  );
}

export default function CoffeeDetailPage() {
  const { id } = useParams();
  const { addItem } = useCartStore();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const { showToast } = useToast();

  const [coffee, setCoffee] = useState<Coffee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedGrind, setSelectedGrind] = useState<GrindType>("whole_bean");
  const [traceability, setTraceability] = useState<TraceabilityRecord[]>([]);
  const [loadingTraceability, setLoadingTraceability] = useState(false);
  const [traceabilityError, setTraceabilityError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCoffee = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<Coffee>(`/products/${id}`);
        setCoffee(response.data);
      } catch (err) {
        console.error("Error fetching coffee details:", err);
        setError("No se pudo cargar la información del café.");
      } finally {
        setLoading(false);
      }
    };

    const fetchTraceability = async () => {
      setLoadingTraceability(true);
      setTraceabilityError(null);
      try {
        const response = await api.get<TraceabilityRecord[]>(`/traceability/${id}`);
        setTraceability(response.data);
      } catch (err) {
        console.error("Error fetching traceability:", err);
        setTraceabilityError("No se pudo cargar la trazabilidad.");
      } finally {
        setLoadingTraceability(false);
      }
    };

    if (id) {
      fetchCoffee();
      fetchTraceability();
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!coffee) return;

    if (isLoggedIn) {
      try {
        const response = await api.post('/cart', {
          productId: coffee.id,
          quantity,
          grindType: selectedGrind,
        });

        const fetchedItem = response.data;

        addItem({
          id: fetchedItem.id,
          product: fetchedItem.product,
          quantity: fetchedItem.quantity,
          grindType: fetchedItem.grindType,
        });

        showToast('¡Añadido al carrito!', 'success');
        return;
      } catch (err) {
        console.error('Error al agregar al carrito backend:', err);
        showToast('No se pudo agregar el producto al carrito.', 'error');
      }
    }

    // Local cart fallback para usuarios no logueados
    addItem({
      id: crypto.randomUUID(),
      product: coffee,
      quantity,
      grindType: selectedGrind,
    });
    showToast('¡Añadido al carrito!', 'success');
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <EmptyState
          title="Error al cargar el café"
          description={error}
          icon="🚫"
        />
      </div>
    );
  }

  if (!coffee) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <EmptyState
          title="Café no encontrado"
          description="El café que buscas no está disponible o no existe."
          icon="🔍"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Coffee Image */}
        <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={coffee.imageUrl || "/placeholder-coffee.jpg"}
            alt={coffee.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Coffee Details */}
        <div>
          <h1 className="text-4xl font-extrabold text-stone-900 leading-tight">
            {coffee.name}
          </h1>
          <p className="text-amber-700 text-lg mt-2">
            {coffee.originCountry} &middot; {coffee.originRegion}
          </p>
          <div className="flex items-center mt-3 space-x-2">
            <RatingStars value={coffee.scoreSca / 20} readonly />
            <span className="text-sm text-stone-600">({coffee.scoreSca} SCA)</span>
          </div>

          <p className="mt-6 text-stone-700 leading-relaxed">
            {coffee.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold text-stone-800">Variedad</h3>
              <p className="text-stone-600">{coffee.variety}</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-800">Proceso</h3>
              <p className="text-stone-600">{coffee.process}</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-800">Nivel de Tostado</h3>
              <p className="text-stone-600">{coffee.roastLevel}</p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-800">Peso</h3>
              <p className="text-stone-600">{coffee.weightGrams}g</p>
            </div>
          </div>

          {/* Flavor Profile */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-stone-900 mb-4">Notas de Sabor</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {coffee.flavorNotes.map((note) => (
                <span
                  key={note}
                  className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {note}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FlavorBar label="Dulzor" value={coffee.sweetness} />
              <FlavorBar label="Acidez" value={coffee.acidity} />
              <FlavorBar label="Cuerpo" value={coffee.body} />
              <FlavorBar label="Amargor" value={coffee.bitterness} />
            </div>
          </div>

          {/* Price and Add to Cart */}
          <div className="mt-8 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between">
            <div className="text-4xl font-bold text-amber-800 mb-4 sm:mb-0">
              {formatPrice(coffee.priceCents)}
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-stone-300 rounded-lg">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-l-lg"
                >
                  -
                </button>
                <span className="px-4 py-2 text-stone-800 font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-r-lg"
                >
                  +
                </button>
              </div>
              <div className="relative">
                <select
                  value={selectedGrind}
                  onChange={(e) => setSelectedGrind(e.target.value as GrindType)}
                  className="block w-full px-4 py-2 pr-8 rounded-lg border border-stone-300 bg-white text-stone-800 appearance-none focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  {grindOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-stone-700">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
              <Button onClick={handleAddToCart} className="w-full sm:w-auto">
                Añadir al Carrito
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Producer Story */}
      {coffee.producer && (
        <section className="mt-12 pt-8 border-t border-stone-200">
          <h2 className="text-3xl font-extrabold text-stone-900 mb-6">Historia del Productor</h2>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {coffee.producer.photoUrl && (
              <div className="relative w-full md:w-1/3 h-64 rounded-lg overflow-hidden shadow-md flex-shrink-0">
                <Image
                  src={coffee.producer.photoUrl}
                  alt={coffee.producer.farmName}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            )}
            <div className="flex-grow">
              <h3 className="text-2xl font-bold text-stone-800">{coffee.producer.farmName}</h3>
              <p className="text-amber-700 mt-1">
                {coffee.producer.region}, {coffee.producer.country} &middot; {coffee.producer.altitudeMasl} msnm
              </p>
              <p className="mt-4 text-stone-700 leading-relaxed">
                {coffee.producer.story}
              </p>
              {coffee.producer.certifications && coffee.producer.certifications.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold text-stone-800 mb-2">Certificaciones:</h4>
                  <div className="flex flex-wrap gap-2">
                    {coffee.producer.certifications.map((cert) => (
                      <span key={cert} className="bg-stone-100 text-stone-700 px-3 py-1 rounded-full text-sm">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Farm location map */}
      <section className="mt-10 pt-8 border-t border-stone-200">
        <h2 className="text-3xl font-extrabold text-stone-900 mb-4">Ubicación de la finca</h2>
        <OriginMap
          latitude={coffee.latitude}
          longitude={coffee.longitude}
          region={coffee.originRegion}
        />
      </section>

      {/* Traceability Section */}
      <section className="mt-12 pt-8 border-t border-stone-200">
        <h2 className="text-3xl font-extrabold text-stone-900 mb-6">Trazabilidad Blockchain</h2>
        {loadingTraceability ? (
          <p className="text-stone-600">Cargando datos de trazabilidad...</p>
        ) : traceabilityError ? (
          <p className="text-red-600">{traceabilityError}</p>
        ) : traceability.length === 0 ? (
          <EmptyState
            title="Sin datos de trazabilidad"
            description="Aún no hay registros de trazabilidad para este café."
            icon="🔗"
          />
        ) : (
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-amber-200 hidden md:block" />
            <div className="space-y-8">
              {traceability.map((record) => (
                <div key={record.id} className="relative flex items-start md:pl-10">
                  <div className="absolute -left-0.5 md:left-3.5 top-3 w-3 h-3 rounded-full bg-amber-700 z-10" />
                  <div className="flex-shrink-0 mr-4 text-stone-500 md:w-32">
                    <p className="text-sm">
                      {new Date(record.timestamp).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-xs">
                      {new Date(record.timestamp).toLocaleTimeString("es-ES", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <div className="bg-white p-5 rounded-lg shadow-md flex-grow">
                    <h3 className="text-lg font-bold text-stone-800">{record.stage}</h3>
                    <p className="mt-1 text-stone-700">{record.description}</p>
                    {record.location && (
                      <p className="mt-2 text-sm text-stone-500">
                        Ubicación: {record.location}
                      </p>
                    )}
                    {record.photoUrl && (
                      <div className="mt-4 relative h-48 w-full rounded-md overflow-hidden bg-stone-100">
                        <Image
                          src={record.photoUrl}
                          alt={record.stage}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Reviews Section - Placeholder */}
      <section className="mt-12 pt-8 border-t border-stone-200">
        <h2 className="text-3xl font-extrabold text-stone-900 mb-6">Reseñas de Clientes</h2>
        <EmptyState
          title="Sé el primero en reseñar este café"
          description="Comparte tu experiencia y ayuda a otros amantes del café."
          icon="✍️"
        />
        {/* Aquí iría la lógica para mostrar y añadir reseñas */}
      </section>
    </div>
  );
}
