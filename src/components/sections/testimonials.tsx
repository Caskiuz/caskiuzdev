"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote, Star } from "lucide-react";

export interface TestimonialData {
  id: string | number;
  name: string;
  role?: string | null;
  company?: string | null;
  content: string;
  rating: number;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/**
 * Solo muestra reseñas aprobadas que llegan desde la base de datos.
 * Si no hay ninguna, la sección no se renderiza: nunca se rellena con
 * testimonios de ejemplo.
 */
export function Testimonials({ testimonials }: { testimonials: TestimonialData[] }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (testimonials.length === 0) return null;

  return (
    <section ref={ref} id="testimonials" className="relative py-16 sm:py-20 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
            Testimonios
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Lo que dicen <span className="metal-text">mis clientes</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Comentarios reales de clientes que ya trabajaron conmigo.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className="relative glass-card spotlight-card p-5 group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="absolute top-3 right-3 text-aff-cyan/10">
                <Quote className="w-8 h-8" />
              </div>

              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
                {Array.from({ length: Math.max(0, 5 - testimonial.rating) }).map((_, j) => (
                  <Star key={`e${j}`} className="w-3.5 h-3.5 text-muted-foreground/30" />
                ))}
              </div>

              <p className="text-foreground leading-relaxed mb-4 relative z-10 text-xs sm:text-sm line-clamp-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-2.5 border-t border-border pt-3">
                <div className="w-8 h-8 rounded-full bg-aff-cyan/10 flex items-center justify-center text-aff-cyan font-bold text-xs">
                  {testimonial.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-sm leading-tight">{testimonial.name}</p>
                  <p className="text-[11px] text-muted-foreground leading-tight">
                    {testimonial.role || ""}
                    {testimonial.company ? ` · ${testimonial.company}` : ""}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
