import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  MessageCircle,
  Rocket,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppCTA } from "@/components/ui/whatsapp-cta";
import { getSiteConfig } from "@/lib/site-config";

export const revalidate = 300;

const BASE_URL = "https://caskiuz.vercel.app";
const PHONE_FALLBACK = "584262931869";

export const metadata: Metadata = {
  title: "Proyectos a medida: plataformas, SaaS y automatización con IA | Caskiuz",
  description:
    "Plataformas web, SaaS, apps y automatizaciones con IA hechas a medida. Desde $1,500 USD. Diagnóstico gratuito y propuesta con alcance y precio en 24–48 h.",
  alternates: { canonical: `${BASE_URL}/proyectos-a-medida` },
  openGraph: {
    title: "Proyectos a medida | Caskiuz",
    description:
      "Plataformas web, SaaS, apps y automatizaciones con IA hechas a medida. Desde $1,500 USD.",
    url: `${BASE_URL}/proyectos-a-medida`,
    type: "website",
    images: [
      {
        url: "/api/og?title=Proyectos%20a%20medida&subtitle=Plataformas%2C%20SaaS%20y%20automatizaci%C3%B3n%20con%20IA",
        width: 1200,
        height: 630,
        alt: "Caskiuz — proyectos a medida",
      },
    ],
  },
};

const solutions = [
  {
    icon: Rocket,
    title: "Plataformas y SaaS",
    text: "Productos con usuarios, planes, pagos y panel de administración. Desde el MVP hasta la versión que ya venden.",
  },
  {
    icon: Bot,
    title: "Integraciones con IA",
    text: "Chatbots, agentes, análisis de documentos y automatizaciones que conectan tus datos con modelos de IA.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce a medida",
    text: "Tiendas con catálogo, checkout, inventario, envíos y pagos locales o internacionales.",
  },
  {
    icon: BarChart3,
    title: "Sistemas internos",
    text: "Dashboards, CRM, reportes y herramientas que ordenan la operación de tu equipo.",
  },
  {
    icon: Smartphone,
    title: "Apps móviles",
    text: "Apps nativas o multiplataforma conectadas a una web, un pago y una operación real.",
  },
  {
    icon: CheckCircle2,
    title: "Automatización de procesos",
    text: "Flujos en n8n que conectan formularios, correos, facturación, WhatsApp y tus herramientas.",
  },
];

const process = [
  {
    title: "Diagnóstico",
    time: "15 min · gratis",
    text: "Entiendo el negocio, el objetivo y las restricciones. Si no soy la persona indicada, te lo digo en esa llamada.",
  },
  {
    title: "Propuesta",
    time: "24–48 h",
    text: "Alcance, entregables, fechas, precio y forma de pago por escrito. Sin sorpresas después.",
  },
  {
    title: "Anticipo",
    time: "50%",
    text: "Reservo el tiempo del equipo y arrancamos. En proyectos grandes se puede pagar por fases.",
  },
  {
    title: "Construcción",
    time: "Demos semanales",
    text: "Ves avances cada semana y decides sobre algo que ya funciona, no sobre promesas.",
  },
  {
    title: "Entrega",
    time: "Soporte acordado",
    text: "Publicamos, te capacito para usarlo y acordamos el soporte. Mantenimiento mensual opcional.",
  },
];

const priceDrivers = [
  "Número de pantallas y flujos",
  "Roles y permisos de usuarios",
  "Pagos, WhatsApp o integraciones externas",
  "Automatización con IA y uso de datos",
  "Migración de contenido o sistemas actuales",
  "Diseño desde cero o sobre tu marca",
  "Soporte, mantenimiento y plazos",
];

const cases = [
  {
    id: "comeya",
    name: "ComeYa",
    tag: "Delivery · iOS + Android",
    text: "App de delivery con menú, pedido, seguimiento del repartidor, pagos y panel para restaurantes.",
    href: "https://comeya.es",
  },
  {
    id: "beefinder",
    name: "BeeFinder",
    tag: "Marketplace de servicios",
    text: "Publicación de tareas, reservas, pagos, perfiles de proveedores y apps para clientes y profesionales.",
    href: "https://beefinder.net",
  },
  {
    id: "highpower",
    name: "HighPower",
    tag: "Web3 · Dashboard",
    text: "Plataforma DeFi con staking, pools de liquidez, NFTs, conexión de wallet y métricas en vivo.",
    href: "https://highpowercoinproject.vercel.app",
  },
];

const faqs = [
  {
    q: "¿Cuánto cuesta un proyecto a medida?",
    a: "Desde $1,500 USD. El precio final depende del alcance y te lo entrego por escrito en la propuesta, 24–48 horas después del diagnóstico. No pongo un número al aire.",
  },
  {
    q: "¿Puedo empezar por una parte?",
    a: "Sí. Si hay una primera fase que resuelve un problema concreto, empezamos por ahí y luego ampliamos. Es la forma más segura de avanzar.",
  },
  {
    q: "¿Necesito tener todo definido antes de hablar?",
    a: "No. En el diagnóstico aterrizamos el objetivo, el alcance mínimo y lo que no vale la pena hacer ahora.",
  },
  {
    q: "¿Trabajas con clientes fuera de Venezuela?",
    a: "Sí. Trabajo remoto con clientes en Latinoamérica, Estados Unidos y Europa. Todo el proceso puede ser por videollamada y WhatsApp.",
  },
  {
    q: "¿Cómo se paga?",
    a: "50% de anticipo y 50% al entregar, o por fases en proyectos grandes. Los precios están en USD y coordino métodos de pago locales según el país.",
  },
];

export default async function ProyectosAMedidaPage() {
  const config = await getSiteConfig();
  const phone = config.contact_whatsapp || PHONE_FALLBACK;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden aff-glow pt-28 pb-16 sm:pb-20">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-aff-cyan" />
            Proyectos a medida · Desde $1,500 USD
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            Proyectos a medida: plataformas, SaaS y automatización{" "}
            <span className="metal-text">con IA</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Si tu proyecto no cabe en una landing, lo diseño contigo, lo construyo por fases
            y te doy alcance, precio y fechas por escrito antes de empezar.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppCTA
              phone={phone}
              message="Hola, vengo de la página de proyectos a medida y quiero agendar un diagnóstico."
              cta="custom-hero-whatsapp"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-[#25D366] hover:bg-[#22c55e] rounded-xl transition-all duration-200 shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Cuéntame tu proyecto
            </WhatsAppCTA>
            <a
              href="#proceso"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold rounded-xl border border-glass-border glass-card hover:bg-surface-hover transition-colors"
            >
              Ver cómo trabajamos <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Diagnóstico gratuito de 15 minutos. Sin compromiso.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-center">
            {[
              ["Desde $1,500 USD", "Inversión inicial"],
              ["24–48 h", "Propuesta con alcance y precio"],
              ["50% / 50%", "O por fases si es más grande"],
            ].map(([value, label]) => (
              <div key={label} className="metal-card rounded-xl p-4">
                <p className="text-lg font-bold text-aff-cyan">{value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qué construyo */}
      <section id="que-construyo" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
              Qué construyo
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              Para negocios que ya venden y quieren <span className="metal-text">ordenar, automatizar o escalar</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              No es una lista cerrada. Es lo que suelo construir cuando el problema es más
              grande que una web informativa.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((solution) => (
              <div key={solution.title} className="metal-card rounded-2xl p-5">
                <div className="w-10 h-10 rounded-xl bg-aff-cyan/10 flex items-center justify-center mb-4">
                  <solution.icon className="w-5 h-5 text-aff-cyan" />
                </div>
                <h3 className="text-lg font-bold">{solution.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {solution.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section id="proceso" className="py-16 sm:py-20 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
              Cómo trabajamos
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              Un proceso claro, <span className="metal-text">sin sorpresas</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Desde la primera llamada sabes qué sigue, cuánto cuesta y cuándo se entrega.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {process.map((item, index) => (
              <div key={item.title} className="metal-card rounded-2xl p-5 flex flex-col">
                <span className="text-3xl font-bold metal-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-aff-cyan">{item.time}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Precio */}
      <section id="precio" className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
              Inversión
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              ¿De qué depende el <span className="metal-text">precio</span>?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Un proyecto a medida no se cobra por hora: se cobra por el resultado y la
              complejidad. Estos son los factores que lo mueven.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {priceDrivers.map((driver) => (
                <li key={driver} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-aff-cyan shrink-0 mt-0.5" />
                  {driver}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <p className="text-sm text-muted-foreground">Precio de partida</p>
            <p className="mt-1 text-4xl font-bold metal-text">$1,500 USD</p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              El precio final sale de la propuesta escrita. Si lo que necesitas se resuelve
              con una landing de $149 o una web de $299, te lo digo en el diagnóstico y no
              te vendo un proyecto que no necesitas.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <WhatsAppCTA
                phone={phone}
                message="Hola, quiero un diagnóstico gratuito para un proyecto a medida."
                cta="custom-price-whatsapp"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#22c55e] rounded-full transition-all"
              >
                <MessageCircle className="w-4 h-4" /> Pedir diagnóstico gratis
              </WhatsAppCTA>
              <Link
                href="/#contact"
                data-cta="custom-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-full border border-glass-border glass-card hover:border-aff-cyan/40 hover:text-aff-cyan transition-all"
              >
                Prefiero dejar mis datos <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Casos */}
      <section id="casos" className="py-16 sm:py-20 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
              Prueba
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              Proyectos reales, <span className="metal-text">abiertos al público</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              No son mockups. Puedes entrar, probarlos y ver cómo están construidos.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cases.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cta={`custom-case-${item.id}`}
                className="group metal-card rounded-2xl p-5 flex flex-col hover:border-aff-cyan/30 transition-colors"
              >
                <span className="text-xs font-semibold text-aff-cyan uppercase tracking-wider">
                  {item.tag}
                </span>
                <h3 className="mt-2 text-xl font-bold">{item.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {item.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-aff-cyan">
                  Ver proyecto <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-sm font-semibold text-aff-cyan uppercase tracking-wider">
              Preguntas frecuentes
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
              Lo que suelen <span className="metal-text">preguntar</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="group metal-card rounded-2xl p-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer font-semibold text-sm sm:text-base list-none">
                  {item.q}
                  <span className="text-aff-cyan text-xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-aff-blue/10 via-aff-blue/5 to-aff-cyan/10 border border-aff-blue/20 p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold">
              ¿Hablamos de tu proyecto?
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Cuéntame en dos líneas qué quieres lograr. Te digo si puedo ayudarte y, si
              aplica, agendamos el diagnóstico de 15 minutos.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <WhatsAppCTA
                phone={phone}
                message="Hola, vengo de la página de proyectos a medida. Quiero conversar sobre mi proyecto."
                cta="custom-final-whatsapp"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-[#25D366] hover:bg-[#22c55e] rounded-full transition-all duration-200 shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" /> Cuéntame tu proyecto
              </WhatsAppCTA>
              <Link
                href="/#contact"
                data-cta="custom-final-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold rounded-full border border-glass-border glass-card hover:border-aff-cyan/40 hover:text-aff-cyan transition-all"
              >
                Dejar mis datos <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
