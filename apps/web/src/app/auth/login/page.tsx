'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import api from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      router.push('/');
    }
  }, [isLoggedIn, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor completa todos los campos.');
      return;
    }

    setLoading(true);

    try {
      // Petición al backend usando la instancia configurada
      const response = await api.post('/auth/login', { email, password });
      
      // Extraemos token (puede venir como accessToken o token) y el usuario
      const { accessToken, token, user } = response.data;
      const finalToken = accessToken || token;

      if (finalToken && user) {
        login(finalToken, user);
        
        // Redirección inteligente: Si es ADMIN va al panel, si no, al home
        if (user.role === 'ADMIN') {
          router.push('/admin');
        } else {
          router.push('/');
        }
      }
    } catch (err: any) {
      if (axios.isAxiosError(err)) {
        // Error de red (Backend apagado o URL mal configurada)
        if (err.code === 'ERR_NETWORK' || !err.response) {
          setError('Error de conexión: El servidor no responde. Verifica tu .env.local y que el backend esté corriendo.');
        } else if (err.response.status === 401) {
          setError('Email o contraseña incorrectos.');
        } else {
          setError(err.response.data?.message || 'Error al intentar iniciar sesión.');
        }
      } else {
        setError('Ocurrió un error inesperado. Revisa la consola.');
      }
      console.error('Error en Login:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-[2.5rem] shadow-xl p-10 border border-stone-100">
        <div className="text-center mb-8">
          <div className="text-3xl font-black text-amber-800 tracking-tighter">☕ KAFÉ</div>
          <h2 className="text-2xl font-bold mt-4 text-stone-900">Bienvenido de vuelta</h2>
          <p className="text-sm text-stone-500 mt-2">Ingresa para gestionar la trazabilidad.</p>
        </div>

        <div className="space-y-5">
          <Input
            type="email"
            label="Correo electrónico"
            placeholder="marta@test.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            label="Contraseña"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl font-medium animate-in fade-in zoom-in-95">
              {error}
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full py-4 rounded-2xl text-lg shadow-lg shadow-amber-900/10">
            {loading ? 'Validando...' : 'Iniciar sesión'}
          </Button>
        </div>

        <p className="text-sm text-center text-stone-500 mt-8">
          ¿No tienes cuenta?{' '}
          <a href="/auth/register" className="text-amber-700 hover:text-amber-800 font-bold underline-offset-4 hover:underline">
            Regístrate
          </a>
        </p>
      </form>
    </div>
  );
}