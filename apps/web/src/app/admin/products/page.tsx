'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';

interface Product {
  id: string;
  name: string;
  originCountry: string;
  originRegion: string;
  priceCents: number;
  stockQuantity: number;
  isActive: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/products?limit=100');
      setProducts(res.data.data || []);
      setError('');
    } catch (err) {
      setError('No se pudo cargar productos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    if (!confirm('Eliminar este producto?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('No se pudo eliminar el producto');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Dashboard Admin - Productos</h1>
        <Link href="/admin/products/new" className="btn btn-primary">
          Crear Nuevo
        </Link>
      </div>

      {loading && <p>Cargando productos...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <table className="w-full table-auto border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">Nombre</th>
              <th>Origen</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Activo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-2">{product.name}</td>
                <td>{`${product.originRegion}, ${product.originCountry}`}</td>
                <td>{(product.priceCents / 100).toFixed(2)}</td>
                <td>{product.stockQuantity}</td>
                <td>{product.isActive ? 'Sí' : 'No'}</td>
                <td>
                  <Link href={`/admin/products/new?edit=${product.id}`} className="text-blue-600">Editar</Link>
                  {' | '}
                  <button onClick={() => deleteProduct(product.id)} className="text-red-600">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
