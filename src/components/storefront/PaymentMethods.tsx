import { Banknote, Landmark } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

// Logos en /public/pagos. "wide" = alargado (se iguala por ancho); "compact" = casi cuadrado (por alto).
const ONLINE: { name: string; file: string; shape: "wide" | "compact" }[] = [
  { name: "Visa", file: "/pagos/visa.svg", shape: "wide" },
  { name: "Mastercard", file: "/pagos/mastercard.svg", shape: "compact" },
  { name: "Nequi", file: "/pagos/nequi.svg", shape: "wide" },
  { name: "PSE", file: "/pagos/pse.png", shape: "compact" },
  { name: "Wompi", file: "/pagos/wompi.svg", shape: "wide" },
];

export function PaymentMethods() {
  return (
    <section className="w-full px-6 sm:px-10 lg:px-16 py-16 bg-[#F6EBE8]">
      <ScrollReveal variant="fadeUp" className="max-w-4xl mx-auto text-center">
        <span className="text-[10px] tracking-[0.25em] uppercase text-[#B5888A] font-[500]">
          Compra con tranquilidad
        </span>
        <h2
          className="text-3xl sm:text-4xl text-[#252525] mt-1 mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Medios de pago
        </h2>

        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {ONLINE.map(({ name, file, shape }) => (
            <li key={name} title={name} className="flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={file}
                alt={name}
                className={
                  shape === "wide"
                    ? "w-20 h-auto sm:w-auto sm:h-10 sm:max-w-28 object-contain"
                    : "h-9 w-auto sm:h-10 object-contain"
                }
              />
            </li>
          ))}
          <li className="flex items-center gap-2 text-[#252525]">
            <Landmark size={24} strokeWidth={1.25} className="text-[#B5888A]" />
            <span className="text-sm tracking-[0.08em] uppercase font-[500]">Transferencia</span>
          </li>
          <li className="flex items-center gap-2 text-[#252525]">
            <Banknote size={24} strokeWidth={1.25} className="text-[#B5888A]" />
            <span className="text-sm tracking-[0.08em] uppercase font-[500]">Contraentrega</span>
          </li>
        </ul>

        <p className="mt-8 text-sm text-[#5F5F5F]">
          Tarjetas de crédito y débito, Nequi y PSE con Wompi. Transferencia en todo el país. Contraentrega en Cartagena.
        </p>
      </ScrollReveal>
    </section>
  );
}
