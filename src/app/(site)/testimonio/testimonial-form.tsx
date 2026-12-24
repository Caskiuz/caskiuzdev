"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send, Star } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function TestimonialForm() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !content.trim()) {
      setError("Nombre y comentario son obligatorios.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          role: role.trim() || null,
          company: company.trim() || null,
          content: content.trim(),
          rating,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo enviar. Intenta de nuevo.");
        return;
      }

      trackEvent("testimonial_submit");
      setSuccess(true);
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="glass-card p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold">¡Gracias por tu testimonio!</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Lo reviso y lo publico pronto. Me ayuda mucho a que más negocios confíen en este trabajo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-5">
      <div>
        <label htmlFor="testimonial-name" className="block text-xs font-medium mb-1.5">
          Tu nombre *
        </label>
        <input
          id="testimonial-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border focus:border-aff-cyan focus:ring-2 focus:ring-aff-cyan/20 outline-none transition-all text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="testimonial-role" className="block text-xs font-medium mb-1.5">
            Rol o cargo
          </label>
          <input
            id="testimonial-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Dueño, fundadora, gerente..."
            maxLength={80}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border focus:border-aff-cyan focus:ring-2 focus:ring-aff-cyan/20 outline-none transition-all text-sm"
          />
        </div>
        <div>
          <label htmlFor="testimonial-company" className="block text-xs font-medium mb-1.5">
            Negocio o proyecto
          </label>
          <input
            id="testimonial-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Nombre de tu negocio"
            maxLength={100}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border focus:border-aff-cyan focus:ring-2 focus:ring-aff-cyan/20 outline-none transition-all text-sm"
          />
        </div>
      </div>

      <div>
        <span className="block text-xs font-medium mb-1.5">Calificación</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`${value} de 5 estrellas`}
              className="p-0.5 cursor-pointer"
            >
              <Star
                className={`w-6 h-6 ${
                  value <= rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground/40"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="testimonial-content" className="block text-xs font-medium mb-1.5">
          Tu experiencia *
        </label>
        <textarea
          id="testimonial-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          placeholder="¿Qué necesitabas, qué se entregó y qué resultado tuviste? Con tus palabras."
          maxLength={1500}
          className="w-full px-3.5 py-2.5 rounded-xl bg-surface border border-border focus:border-aff-cyan focus:ring-2 focus:ring-aff-cyan/20 outline-none transition-all text-sm resize-none"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Se revisa antes de publicarse. No comparto tus datos.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white btn-aff disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Enviando...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Enviar testimonio
            </>
          )}
        </button>
      </div>
    </form>
  );
}
