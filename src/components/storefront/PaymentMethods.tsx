import { CreditCard, Landmark } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const METHODS = [
  {
    icon: CreditCard,
    title: "Wompi",
    detail: "Tarjeta de crédito, débito y PSE",
  },
  {
    icon: Landmark,
    title: "Transferencia",
    detail: "Disponible en Cartagena",
  },
];

export function PaymentMethods() {
  return (
    <section className="w-full px-6 sm:px-10 lg:px-16 py-16 bg-white border-t border-[#EDE3E0]">
      <ScrollReveal variant="fadeUp" className="max-w-3xl mx-auto text-center">
        <span className="text-[10px] tracking-[0.25em] uppercase text-[#B5888A] font-[500]">
          Compra con tranquilidad
        </span>
        <h2
          className="text-3xl sm:text-4xl text-[#252525] mt-1 mb-10"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Medios de pago
        </h2>

        <ul className="grid gap-px sm:grid-cols-2 bg-[#EDE3E0] border border-[#EDE3E0]">
          {METHODS.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="bg-white flex flex-col items-center gap-3 px-6 py-8">
              <Icon size={26} strokeWidth={1.25} className="text-[#B5888A]" />
              <span
                className="text-xl text-[#252525]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {title}
              </span>
              <span className="text-sm text-[#7B7B7B]">{detail}</span>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  );
}
