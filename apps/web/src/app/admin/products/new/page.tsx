'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import api from '@/lib/api';

const initial = {
  name: '',
  description: '',
  originCountry: '',
  originRegion: '',
  producerId: '',
  variety: '',
  process: 'WASHED',
  roastLevel: 'MEDIUM',
  flavorNotes: '',
  scoreSca: 80,
  priceCents: 0,
  weightGrams: 340,
  stockQuantity: 0,
  imageUrl: '',
  isActive: true,
  stripePriceId: '',
};

export default function AdminProductsNewPage() {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/products', {
        ...form,
        flavorNotes: form.flavorNotes.split(',').map((n) => n.trim()).filter(Boolean),
      });

      setSuccess('Producto creado.');
      setTimeout(() => {
        router.push('/admin/products');
      }, 750);
    } catch (err) {
      setError('No se pudo crear el producto.');
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Crear / Editar Producto</h1>
      {error && <p className="text-red-600">{error}</p>}
      {success && <p className="text-green-600">{success}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        {['name', 'description', 'originCountry', 'originRegion', 'producerId', 'variety', 'stripePriceId', 'imageUrl'].map((field) => (
          <div key={field}>
            <label className="block font-medium">{field}</label>
            <input
              value={(form as any)[field]}
              onChange={(event) => setForm((prev) => ({ ...prev, [field]: event.target.value }))}
              className="w-full border rounded p-2"
            />
          </div>
        ))}

        <div>
          <label className="block font-medium">Flavor Notes (coma separados)</label>
          <input
            value={form.flavorNotes}
            onChange={(event) => setForm((prev) => ({ ...prev, flavorNotes: event.target.value }))}
            className="w-full border rounded p-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-medium">Precio (centavos)</label>
            <input
              type="number"
              value={form.priceCents}
              onChange={(event) => setForm((prev) => ({ ...prev, priceCents: Number(event.target.value) }))}
              className="w-full border rounded p-2"
            />
          </div>
          <div>
            <label className="block font-medium">Stock</label>
            <input
              type="number"
              value={form.stockQuantity}
              onChange={(event) => setForm((prev) => ({ ...prev, stockQuantity: Number(event.target.value) }))}
              className="w-full border rounded p-2"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium">Activo</label>
          <select value={form.isActive ? 'true' : 'false'} onChange={(e) => setForm((prev) => ({ ...prev, isActive: e.target.value === 'true' }))} className="w-full border rounded p-2">
            <option value="true">Sí</option>
            <option value="false">No</option>
          </select>
        </div>

        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Guardar
        </button>
      </form>
    </div>
  );
}
