import Link from 'next/link';
import { Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 gap-8 lg:grid-cols-4">
        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-amber-100">☕ KAFÉ</h3>
          <p className="text-sm text-stone-300">Café ético de especialidad, trazabilidad desde la finca a tu taza.</p>
          <div className="flex items-center gap-3 pt-2">
            <Link href="#" className="text-stone-400 hover:text-amber-400" aria-label="Instagram"><Instagram size={20} /></Link>
            <Link href="#" className="text-stone-400 hover:text-amber-400" aria-label="Twitter"><Twitter size={20} /></Link>
            <Link href="#" className="text-stone-400 hover:text-amber-400" aria-label="YouTube"><Youtube size={20} /></Link>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-stone-100 mb-3">Explorar</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cafes" className="hover:text-amber-400">Catálogo</Link></li>
            <li><Link href="/quiz" className="hover:text-amber-400">Quiz de sabor</Link></li>
            <li><Link href="/subscriptions" className="hover:text-amber-400">Suscripciones</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-stone-100 mb-3">Compañía</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-amber-400">Sobre Nosotros</Link></li>
            <li><Link href="/blog" className="hover:text-amber-400">Blog</Link></li>
            <li><Link href="/impact" className="hover:text-amber-400">Impacto</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-stone-100 mb-3">Soporte</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/faq" className="hover:text-amber-400">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-amber-400">Contacto</Link></li>
            <li><Link href="/shipping" className="hover:text-amber-400">Envíos</Link></li>
          </ul>
          <div className="mt-6">
            <p className="text-sm text-stone-300 mb-2">Suscríbete a nuestro newsletter</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="tu@correo.com"
                aria-label="Email"
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
              />
              <button className="rounded-lg bg-amber-700 px-4 text-sm font-semibold text-white hover:bg-amber-800">Suscribirse</button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-700 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col gap-3 justify-between text-xs sm:flex-row sm:items-center">
          <span>© 2025 KAFÉ. Todos los derechos reservados.</span>
          <div className="flex gap-3">
            <Link href="/privacy" className="hover:text-amber-400">Privacy</Link>
            <Link href="/terms" className="hover:text-amber-400">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
