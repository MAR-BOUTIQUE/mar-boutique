import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

// Sirve para cualquier enlace roto y para productos o colecciones que ya no existen.
export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-xl text-center py-24">
        <span
          className="block text-8xl sm:text-9xl text-[#ECD6D1] leading-none"
          style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
        >
          404
        </span>
        <h1
          className="text-3xl sm:text-4xl text-[#252525] mt-6 mb-4"
          style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
        >
          No encontramos esta página
        </h1>
        <p className="text-[15px] text-[#7B7B7B] leading-relaxed mb-10">
          Puede que el enlace haya cambiado o que la prenda que buscas ya no esté disponible.
          Te invitamos a seguir explorando nuestro catálogo.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/catalogo"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#252525] text-white text-[11px] tracking-[0.2em] uppercase font-[500] hover:bg-[#444444] transition-colors"
          >
            Ver catálogo <ArrowRight size={13} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-[#252525] text-[#252525] text-[11px] tracking-[0.2em] uppercase font-[500] hover:bg-[#252525] hover:text-white transition-colors"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
