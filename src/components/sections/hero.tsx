"use client";

import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useReferralCode, appendReferralCode } from "@/lib/referral-cookie";
import { useEffectsOff } from "@/components/layout/site-fx";
import {
  DEFAULT_HERO_OFFERS,
  DEFAULT_HERO_ROTATION_SECONDS,
  MAX_HERO_ROTATION_SECONDS,
  MIN_HERO_ROTATION_SECONDS,
} from "@/lib/hero-defaults";

const Hero3D = lazy(() => import("@/components/ui/hero-3d"));

interface HeroProps {
  config?: Record<string, string>;
}

/** Cinta de beneficios: reemplaza la lista de tecnologías por resultados que entiende un cliente. */
const BENEFITS_MARQUEE = [
  "Webs rápidas",
  "Diseño mobile-first",
  "SEO técnico",
  "WhatsApp integrado",
  "Automatización con IA",
  "Pagos online",
  "Soporte real",
  "Entrega en días",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function LogoFallback() {
  return (
    <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center relative">
      <div className="absolute inset-0 rounded-full border-2 border-aff-blue/20 animate-pulse-glow" />
      <div className="absolute inset-8 rounded-full border border-aff-cyan/30" />
      <span className="metal-text text-9xl font-bold">C</span>
    </div>
  );
}

/** Nombre revelado letra por letra (con blur-in escalonado). */
function RevealName({ name }: { name: string }) {
  return (
    <span className="inline-flex flex-wrap" aria-label={name}>
      {name.split("").map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          className="metal-text inline-block"
          variants={{
            hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.45, delay: 0.15 + i * 0.045 },
            },
          }}
          aria-hidden
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/** Stat con contador animado (3+ / 50+ / 30+ — respeta el sufijo del config). */
function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!match || !inView || !ref.current) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, match, value]);

  return (
    <div className="metal-card spotlight-card rounded-xl p-3">
      <p className="text-sm sm:text-base font-bold text-aff-cyan" ref={ref}>
        {value}
      </p>
      <p className="text-[11px] sm:text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

/**
 * Titular con frases que se alternan. Mantiene reservada la altura de la frase
 * más larga para que el bloque de abajo no salte, pausa con hover y respeta
 * el modo sin efectos / movimiento reducido.
 */
function RotatingHeadline({
  offers,
  rotationMs,
  paused,
  active,
  className,
}: {
  offers: string[];
  rotationMs: number;
  paused: boolean;
  active: boolean;
  className: string;
}) {
  const [slide, setSlide] = useState(0);
  const [hovered, setHovered] = useState(false);
  const activeSlide = offers.length ? slide % offers.length : 0;

  useEffect(() => {
    if (!active || paused || hovered || offers.length < 2) return;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % offers.length);
    }, rotationMs);
    return () => window.clearInterval(timer);
  }, [active, paused, hovered, offers.length, rotationMs]);

  return (
    <motion.h1
      variants={itemVariants}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="sr-only">
        Webs, tiendas online, chatbots de WhatsApp, automatizaciones con IA, apps,
        redes sociales, SEO, visión artificial y soporte para hacer crecer tu negocio.
      </span>
      <span aria-hidden className="grid">
        {offers.map((offer, index) => (
          <motion.span
            key={`${offer}-${index}`}
            className="col-start-1 row-start-1"
            initial={false}
            style={{ userSelect: index === activeSlide ? "text" : "none" }}
            animate={
              index === activeSlide
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 14, filter: "blur(5px)" }
            }
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {offer}
          </motion.span>
        ))}
      </span>
    </motion.h1>
  );
}

export function Hero({ config = {} }: HeroProps) {
  const c = (key: string, fallback: string) => config[key] || fallback;
  const referralCode = useReferralCode();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const fxOff = useEffectsOff();
  const [isDesktop, setIsDesktop] = useState(false);

  const singleOffer = c("hero_offer", "");
  const offersRaw = c("hero_offers", "");
  const rotationSecondsRaw = Number(
    c("hero_rotation_seconds", String(DEFAULT_HERO_ROTATION_SECONDS))
  );
  const rotationMs =
    (Number.isFinite(rotationSecondsRaw)
      ? Math.min(MAX_HERO_ROTATION_SECONDS, Math.max(MIN_HERO_ROTATION_SECONDS, rotationSecondsRaw))
      : DEFAULT_HERO_ROTATION_SECONDS) * 1000;

  const offers = useMemo(() => {
    const fromConfig = offersRaw
      .split(/\r?\n/)
      .map((phrase) => phrase.trim())
      .filter(Boolean);
    const base =
      fromConfig.length > 0
        ? fromConfig
        : singleOffer
          ? [singleOffer, ...DEFAULT_HERO_OFFERS]
          : DEFAULT_HERO_OFFERS;
    return Array.from(new Set(base)).slice(0, 8);
  }, [offersRaw, singleOffer]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const waHref = `https://wa.me/${c("contact_whatsapp", "584262931869").replace(/\D/g, "")}?text=${encodeURIComponent(
    appendReferralCode("Hola, vengo de tu web y quiero conversar sobre un proyecto.", referralCode)
  )}`;

  // Parallax ligado al scroll (desactivado en modo sin efectos)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.08]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const emblemScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden aff-glow pt-16"
    >
      {/* Mismo fondo que la landing de afiliados: grid sutil + glow azul (con parallax) */}
      <motion.div
        className="absolute inset-0 opacity-[0.35]"
        style={
          fxOff
            ? undefined
            : {
                y: bgY,
                opacity: bgOpacity,
                backgroundImage:
                  "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }
        }
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:pt-4 lg:pb-24 grid lg:grid-cols-2 gap-12 items-center">
        {/* Copy (wrapper con parallax; adentro, la entrada escalonada) */}
        <motion.div style={fxOff ? undefined : { y: copyY, opacity: copyOpacity }}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-muted-foreground">
                {c("hero_badge", "Disponible para nuevos proyectos")}
              </span>
            </motion.div>

            {/* Marca personal: nombre + rol, en segundo plano frente a la oferta */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-sm font-medium text-muted-foreground"
            >
              Hola, soy <RevealName name={c("hero_name", "Caskiuz")} />
              <span className="block mt-1 text-xs sm:text-sm">
                {c("hero_title", "Full-Stack Developer & Software Architect")}
              </span>
            </motion.p>

            {/* Titular principal: el beneficio, no el cargo */}
            <RotatingHeadline
              offers={offers}
              rotationMs={rotationMs}
              paused={fxOff}
              active={isInView}
              className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight"
            />

            {/* Subtítulo */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              {c(
                "hero_subtitle",
                "Diseño y programo tu página web, tienda online o automatización con IA. Trabajo directo contigo, sin intermediarios. Proyectos desde $149 USD."
              )}
            </motion.p>

            {/* CTAs: una acción principal, una secundaria */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-4">
              <Link
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="hero-whatsapp"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-[#25D366] hover:bg-[#22c55e] rounded-xl transition-all duration-200 shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                {c("hero_cta_primary", "Cuéntame tu proyecto")}
              </Link>
              <Link
                href="#services"
                data-cta="hero-services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold rounded-xl border border-glass-border glass-card hover:bg-surface-hover transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
                {c("hero_cta_secondary", "Ver servicios y precios")}
              </Link>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-4 text-sm text-muted-foreground"
            >
              Sin compromiso. Te respondo personalmente.
            </motion.p>

            {/* Stats — tarjetas metálicas con contadores animados */}
            <motion.div
              variants={itemVariants}
              className="mt-10 grid grid-cols-3 gap-4 max-w-lg text-center"
            >
              <AnimatedStat
                value={c("hero_stat_1_value", "3+")}
                label={c("hero_stat_1_label", "Años de experiencia")}
              />
              <AnimatedStat
                value={c("hero_stat_2_value", "50+")}
                label={c("hero_stat_2_label", "Proyectos completados")}
              />
              <AnimatedStat
                value={c("hero_stat_3_value", "30+")}
                label={c("hero_stat_3_label", "Clientes satisfechos")}
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Emblema 3D animado (con parallax; en modo sin efectos, logo estático) */}
        <motion.div
          style={fxOff ? undefined : { y: emblemY, scale: emblemScale }}
          className="relative hidden lg:block h-[520px]"
        >
          {isDesktop ? (
            fxOff ? (
              <LogoFallback />
            ) : (
              <Suspense fallback={<LogoFallback />}>
                <Hero3D />
              </Suspense>
            )
          ) : (
            <LogoFallback />
          )}
        </motion.div>
      </div>

      {/* Cinta de beneficios */}
      <div className="fx-marquee absolute bottom-20 left-0 right-0 hidden lg:block" aria-hidden>
        <div className="fx-marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-10 pr-10">
              {BENEFITS_MARQUEE.map((benefit) => (
                <span
                  key={benefit}
                  className="text-sm font-medium text-muted-foreground/50 whitespace-nowrap"
                >
                  {benefit}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator con forma de mouse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
        aria-hidden
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/40 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1 h-2 rounded-full bg-aff-cyan"
            animate={fxOff ? undefined : { y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
