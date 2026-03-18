
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/useToast";

// UI Components
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import FlavorBar from "@/components/ui/FlavorBar";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import { formatPrice } from "@/lib/utils";

interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

interface SubscriptionInfo {
  id: string;
  plan: string;
  planName?: string;
  frequency: string;
  status: string;
  nextDelivery: string;
}

interface OrderInfo {
  id: string;
  status: string;
  totalCents: number;
  createdAt: string;
}

const ProfilePage = () => {
  const router = useRouter();
  const { isLoggedIn, user, logout, setUser } = useAuthStore();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("personal-info");
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [subscriptions, setSubscriptions] = useState<SubscriptionInfo[]>([]);
  const [orders, setOrders] = useState<OrderInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newAddress, setNewAddress] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    isDefault: false,
  });

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/");
      return;
    }

    const fetchProfileData = async () => {
      setLoading(true);
      setError("");

      try {
        const [userRes, addressesRes, ordersRes, subsRes] = await Promise.allSettled([
          api.get('/users/me'),
          api.get('/users/me/addresses'),
          api.get('/orders'),
          api.get('/subscriptions/me'),
        ]);

        if (userRes.status === 'fulfilled') {
          setUser(userRes.value.data);
          setFirstName(userRes.value.data.firstName || '');
          setLastName(userRes.value.data.lastName || '');
        }

        if (addressesRes.status === 'fulfilled') {
          setAddresses(addressesRes.value.data || []);
        }

        if (ordersRes.status === 'fulfilled') {
          setOrders(ordersRes.value.data || []);
        }

        if (subsRes.status === 'fulfilled' && subsRes.value.data) {
          setSubscriptions([subsRes.value.data]);
        } else {
          setSubscriptions([]);
        }
      } catch (err) {
        console.error('Error cargando perfil:', err);
        setError('No se pudo cargar tu perfil. Intenta recargar.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [isLoggedIn, router, setUser]);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10 text-center">
        <p className="text-red-600">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 rounded-lg bg-amber-700 px-4 py-2 text-white">
          Reintentar
        </button>
      </div>
    );
  }

  const handleUpdateProfile = async () => {
    if (!firstName || !lastName) {
      showToast('Nombre y apellido son obligatorios.', 'error');
      return;
    }

    try {
      setLoading(true);
      const res = await api.patch('/users/me', { firstName, lastName });
      setUser(res.data);
      showToast('Perfil actualizado ✅', 'success');
    } catch (err) {
      console.error('Error actualizando perfil', err);
      showToast('No se pudo actualizar tu perfil.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async () => {
    if (!newAddress.street || !newAddress.city || !newAddress.state || !newAddress.zip || !newAddress.country) {
      showToast('Completa todos los campos de dirección.', 'error');
      return;
    }

    try {
      setLoading(true);
      await api.post('/users/me/addresses', {
        street: newAddress.street,
        city: newAddress.city,
        state: newAddress.state,
        postalCode: newAddress.zip,
        country: newAddress.country,
        isDefault: newAddress.isDefault,
      });

      const addressesRes = await api.get('/users/me/addresses');
      setAddresses(addressesRes.data || []);
      setIsAddressModalOpen(false);

      setNewAddress({ street: '', city: '', state: '', zip: '', country: '', isDefault: false });
      showToast('Dirección agregada ✅', 'success');
    } catch (err) {
      console.error('Error guardando dirección', err);
      showToast('No se pudo guardar la dirección.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (!user) return null; // Should not happen due to redirect, but for type safety

    switch (activeTab) {
      case "personal-info":
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-4xl font-bold text-gray-600">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                ) : (
                  user.firstName[0].toUpperCase()
                )}
              </div>
              <div>
                <p className="text-2xl font-semibold">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-gray-500">{user.email}</p>
              </div>
            </div>
            <form onSubmit={(e: React.FormEvent) => e.preventDefault()} className="space-y-4">
              <Input
                label="Nombre"
                value={firstName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFirstName(e.target.value)}
              />
              <Input
                label="Apellido"
                value={lastName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)}
              />
              <Button onClick={handleUpdateProfile}>Actualizar Perfil</Button>
            </form>
            <Button variant="secondary" onClick={logout}>
              Cerrar Sesión
            </Button>
          </div>
        );
      case "flavor-profile":
        return user.flavorProfile ? (
          <div className="space-y-4">
            <FlavorBar label="Dulzor" value={user.flavorProfile.sweetness} />
            <FlavorBar label="Acidez" value={user.flavorProfile.acidity} />
            <FlavorBar label="Cuerpo" value={user.flavorProfile.body} />
            <FlavorBar label="Amargor" value={user.flavorProfile.bitterness} />
            <div className="flex flex-wrap gap-2">
              {user.flavorProfile.preferredOrigins.map((origin) => (
                <Badge key={origin}>{origin}</Badge>
              ))}
              {user.flavorProfile.flavorNotesLiked.map((note) => (
                <Badge key={note}>{note}</Badge>
              ))}
            </div>
            <Button onClick={() => router.push("/quiz")}>
              Rehacer Quiz →
            </Button>
          </div>
        ) : (
          <EmptyState
            title="Aún no has completado nuestro quiz de sabor."
            actionLabel="Hacer Quiz →"
            onAction={() => router.push("/quiz")}
          />
        );
      case "addresses":
        return (
          <div className="space-y-4">
            {addresses.length > 0 ? (
              addresses.map((address: Address, index) => (
                <div key={index} className="p-4 border rounded-md flex justify-between items-center">
                  <div>
                    <p>{address.street}</p>
                    <p>
                      {address.city}, {address.state} {address.postalCode}
                    </p>
                    <p>{address.country}</p>
                  </div>
                  {address.isDefault && <Badge>Principal</Badge>}
                </div>
              ))
            ) : (
              <EmptyState title="Aún no tienes direcciones guardadas." />
            )}
            <Button onClick={() => setIsAddressModalOpen(true)}>Agregar Dirección</Button>

            <Modal
              isOpen={isAddressModalOpen}
              onClose={() => setIsAddressModalOpen(false)}
              title="Agregar Nueva Dirección"
            >
              <form onSubmit={(e: React.FormEvent) => e.preventDefault()} className="space-y-4">
                <Input
                  label="Calle"
                  value={newAddress.street}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAddress({ ...newAddress, street: e.target.value })
                  }
                />
                <Input
                  label="Ciudad"
                  value={newAddress.city}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAddress({ ...newAddress, city: e.target.value })
                  }
                />
                <Input
                  label="Estado"
                  value={newAddress.state}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAddress({ ...newAddress, state: e.target.value })
                  }
                />
                <Input
                  label="Código Postal"
                  value={newAddress.zip}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAddress({ ...newAddress, zip: e.target.value })
                  }
                />
                <Input
                  label="País"
                  value={newAddress.country}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setNewAddress({ ...newAddress, country: e.target.value })
                  }
                />
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={newAddress.isDefault}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setNewAddress({
                        ...newAddress,
                        isDefault: e.target.checked,
                      })
                    }
                    className="mr-2"
                  />
                  <label htmlFor="isDefault">Establecer como principal</label>
                </div>
                <Button onClick={handleAddAddress}>Guardar Dirección</Button>
              </form>
            </Modal>
          </div>
        );
      case "subscription":
        return subscriptions.length > 0 ? (
          subscriptions.map((sub: SubscriptionInfo, index) => (
            <div key={index} className="p-4 border rounded-md space-y-2">
              <h3 className="font-semibold">Plan: {sub.planName || sub.plan}</h3>
              <p>Estado: <Badge>{sub.status}</Badge></p>
              <p>Frecuencia: {sub.frequency}</p>
              <p>Próxima entrega: {new Date(sub.nextDelivery).toLocaleDateString()}</p>
              <div className="flex gap-2">
                <Button variant="outline">Pausar</Button>
                <Button variant="secondary">Cancelar</Button>
              </div>
            </div>
          ))
        ) : (
          <EmptyState
            title="No tienes suscripciones activas."
            actionLabel="Ver Planes →"
            onAction={() => router.push("/subscriptions")}
          />
        );
      case "orders":
        return orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order: OrderInfo) => (
              <div key={order.id} className="p-4 border rounded-md">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">Fecha: {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p>Orden #: {order.id.substring(0, 8)}</p>
                    <p>Total: {formatPrice(order.totalCents)}</p>
                  </div>
                  <Badge
                    variant={
                      order.status === "PENDING"
                        ? "amber"
                        : order.status === "PAID"
                        ? "blue"
                        : order.status === "PROCESSING"
                        ? "amber"
                        : order.status === "SHIPPED"
                        ? "stone"
                        : order.status === "DELIVERED"
                        ? "green"
                        : "red"
                    }
                  >
                    {order.status}
                  </Badge>
                </div>
                {/* Expandable details here */}
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Aún no has realizado ningún pedido."
            actionLabel="Explorar Cafés →"
            onAction={() => router.push("/cafes")}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Mi Perfil</h1>
      <div className="flex flex-col md:flex-row gap-4">
        {/* Tabs for Desktop */}
        <div className="hidden md:flex flex-col space-y-2 w-48">
          <Button
            variant={activeTab === "personal-info" ? "primary" : "outline"}
            onClick={() => setActiveTab("personal-info")}
          >
            Info Personal
          </Button>
          <Button
            variant={activeTab === "flavor-profile" ? "primary" : "outline"}
            onClick={() => setActiveTab("flavor-profile")}
          >
            Perfil de Sabor
          </Button>
          <Button
            variant={activeTab === "addresses" ? "primary" : "outline"}
            onClick={() => setActiveTab("addresses")}
          >
            Direcciones
          </Button>
          <Button
            variant={activeTab === "subscription" ? "primary" : "outline"}
            onClick={() => setActiveTab("subscription")}
          >
            Suscripción
          </Button>
          <Button
            variant={activeTab === "orders" ? "primary" : "outline"}
            onClick={() => setActiveTab("orders")}
          >
            Pedidos
          </Button>
        </div>

        {/* Dropdown for Mobile */}
        <div className="md:hidden w-full mb-4">
          <Select
            value={activeTab}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setActiveTab(e.target.value)}
            options={[
              { label: "Info Personal", value: "personal-info" },
              { label: "Perfil de Sabor", value: "flavor-profile" },
              { label: "Direcciones", value: "addresses" },
              { label: "Suscripción", value: "subscription" },
              { label: "Pedidos", value: "orders" },
            ]}
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 p-4 border rounded-md">{renderContent()}</div>
      </div>
    </div>
  );
};

export default ProfilePage;
