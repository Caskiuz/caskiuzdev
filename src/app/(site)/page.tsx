import type { Metadata } from "next";
import { prisma } from "@/lib/prisma/client";
import { getSiteConfig } from "@/lib/site-config";
import { getActiveClientPaymentMethods, stripPaymentSecrets } from "@/lib/payments";
import { serviceCatalogSchema, reviewsSchema } from "@/lib/seo-schemas";
import { parseServicesData } from "@/lib/services-config";
import { isBuildPhase } from "@/lib/build-phase";
import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Testimonials, type TestimonialData } from "@/components/sections/testimonials";
import { TechStack } from "@/components/sections/tech-stack";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

// ISR 5 min: el config viene cacheado (unstable_cache en site-config) y el
// admin invalida al instante con revalidateTag.
export const revalidate = 300;

const HOME_TITLE = "Caskiuz | Webs, tiendas y automatización con IA para tu negocio";
const HOME_DESCRIPTION =
  "Páginas web, tiendas online y automatizaciones con IA que te ayudan a vender más. Precios claros desde $149 USD. Cuéntame tu proyecto y te respondo personalmente.";
const OG_ALT = "Caskiuz — webs, tiendas y automatización con IA para tu negocio";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: "https://caskiuz.vercel.app" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Caskiuz",
    title: "Webs que te traen clientes, no solo visitas | Caskiuz",
    description: HOME_DESCRIPTION,
    url: "https://caskiuz.vercel.app",
    images: [
      {
        url: "/api/og?title=Webs%20que%20te%20traen%20clientes&subtitle=P%C3%A1ginas%20web%2C%20tiendas%20y%20automatizaci%C3%B3n%20con%20IA",
        width: 1200,
        height: 630,
        alt: OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webs que te traen clientes, no solo visitas | Caskiuz",
    description: HOME_DESCRIPTION,
    images: [
      "/api/og?title=Webs%20que%20te%20traen%20clientes&subtitle=P%C3%A1ginas%20web%2C%20tiendas%20y%20automatizaci%C3%B3n%20con%20IA",
    ],
  },
};

export default async function Home() {
  const config = await getSiteConfig();
  // Los componentes de cliente reciben la configuración sin las cuentas de
  // cobro: todo lo que se les pasa queda serializado en el HTML público.
  const publicConfig = stripPaymentSecrets(config);
  const paymentMethods = getActiveClientPaymentMethods(config);
  const publishedServices = parseServicesData(config["services_data"]);

  // Schemas de dinero: catálogo con precios + reseñas aprobadas (jamás inventadas)
  const approved = isBuildPhase()
    ? []
    : await prisma.testimonial
        .findMany({ where: { approved: true }, orderBy: { createdAt: "desc" }, take: 8 })
        .catch(() => []);

  const reviewSchema = reviewsSchema(
    approved.map((t) => ({
      name: t.name,
      role: t.role,
      company: t.company,
      content: t.content,
      rating: t.rating,
    }))
  );

  const testimonials: TestimonialData[] = approved.map((t) => ({
    id: t.id,
    name: t.name,
    role: t.role,
    company: t.company,
    content: t.content,
    rating: t.rating,
  }));

  return (
    <>
      <JsonLd data={serviceCatalogSchema(publishedServices)} />
      {reviewSchema && <JsonLd data={reviewSchema} />}
      <Hero config={publicConfig} />
      <Services config={publicConfig} paymentMethods={paymentMethods} />
      <Projects />
      <Testimonials testimonials={testimonials} />
      <About config={publicConfig} />
      <TechStack />
      <Contact config={publicConfig} />
    </>
  );
}
