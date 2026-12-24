import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TestimonialForm } from "./testimonial-form";

export const metadata: Metadata = {
  title: "Deja tu testimonio | Caskiuz",
  description: "Cuéntame cómo fue trabajar juntos.",
  robots: { index: false, follow: false },
};

export default function TestimonialPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-aff-cyan transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Volver al inicio
        </Link>

        <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
          Testimonio
        </span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
          ¿Ya trabajamos juntos? <span className="metal-text">Cuéntame cómo fue.</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Tu comentario ayuda a que otros negocios sepan qué esperar. Escríbelo con tus
          palabras, sin adornos: lo que necesitabas, lo que recibiste y el resultado.
        </p>

        <div className="mt-8">
          <TestimonialForm />
        </div>
      </div>
    </div>
  );
}
