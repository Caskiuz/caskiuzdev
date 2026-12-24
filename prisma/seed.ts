import { PrismaClient } from "@prisma/client";
import { defaultServices } from "../src/lib/services-defaults";
import { DEFAULT_HERO_OFFERS, DEFAULT_HERO_ROTATION_SECONDS } from "../src/lib/hero-defaults";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de SiteConfig...");

  // Verificar si ya existen configuraciones para NO sobrescribir datos guardados desde el panel admin
  const existingCount = await prisma.siteConfig.count();
  if (existingCount > 0) {
    console.log(`⚠️  Ya existen ${existingCount} configuraciones en la DB. Seed omitido para preservar datos del admin.`);
    console.log("   Si necesitas reiniciar los datos, vacía la tabla site_config primero.");
    return;
  }

  const configs = [
    // ─── HERO ───
    { key: "hero_name", value: "Caskiuz", group: "hero" },
    { key: "hero_title", value: "Full-Stack Developer & Software Architect", group: "hero" },
    { key: "hero_offer", value: "Webs que te traen clientes, no solo visitas", group: "hero" },
    { key: "hero_offers", value: DEFAULT_HERO_OFFERS.join("\n"), group: "hero" },
    { key: "hero_rotation_seconds", value: String(DEFAULT_HERO_ROTATION_SECONDS), group: "hero" },
    { key: "hero_subtitle", value: "Diseño y programo tu página web, tienda online o automatización con IA. Trabajo directo contigo, sin intermediarios. Proyectos desde $149 USD.", group: "hero" },
    { key: "hero_badge", value: "Disponible para nuevos proyectos", group: "hero" },
    { key: "hero_cta_primary", value: "Cuéntame tu proyecto", group: "hero" },
    { key: "hero_cta_secondary", value: "Ver servicios y precios", group: "hero" },
    { key: "hero_stat_1_value", value: "3+", group: "hero" },
    { key: "hero_stat_1_label", value: "Años de experiencia", group: "hero" },
    { key: "hero_stat_2_value", value: "50+", group: "hero" },
    { key: "hero_stat_2_label", value: "Proyectos completados", group: "hero" },
    { key: "hero_stat_3_value", value: "30+", group: "hero" },
    { key: "hero_stat_3_label", value: "Clientes satisfechos", group: "hero" },

    // ─── ABOUT ───
    { key: "about_label", value: "Sobre mí", group: "about" },
    { key: "about_title", value: "historia", group: "about" },
    { key: "about_bio_title", value: "Más allá del", group: "about" },
    { key: "about_bio_p1", value: "Ayudo a negocios y emprendedores a tener una presencia digital que trabaja para ellos: webs rápidas, tiendas que venden y automatizaciones que ahorran tiempo.", group: "about" },
    { key: "about_bio_p2", value: "Trabajo directo contigo, sin intermediarios. Me encargo del diseño, el desarrollo, la publicación y el soporte, y te explico cada paso sin tecnicismos.", group: "about" },
    { key: "about_quick_location_label", value: "Ubicación", group: "about" },
    { key: "about_quick_location_value", value: "Remoto Global", group: "about" },
    { key: "about_quick_avail_label", value: "Disponible", group: "about" },
    { key: "about_quick_avail_value", value: "Nuevos proyectos", group: "about" },
    { key: "about_tl_1_year", value: "2024 — Presente", group: "about" },
    { key: "about_tl_1_title", value: "Senior Full-Stack Developer", group: "about" },
    { key: "about_tl_1_company", value: "Freelance Internacional", group: "about" },
    { key: "about_tl_1_desc", value: "Desarrollo de aplicaciones web y mobile para clientes en USA, Europa y Latinoamérica. Arquitectura de soluciones cloud-native.", group: "about" },
    { key: "about_tl_2_year", value: "2022 — 2024", group: "about" },
    { key: "about_tl_2_title", value: "Full-Stack Developer", group: "about" },
    { key: "about_tl_2_company", value: "Agencia digital", group: "about" },
    { key: "about_tl_2_desc", value: "Lideré el equipo de frontend en proyectos React/Next.js. Implementé CI/CD pipelines y migraciones a TypeScript.", group: "about" },
    { key: "about_tl_3_year", value: "2020 — 2022", group: "about" },
    { key: "about_tl_3_title", value: "Backend Developer", group: "about" },
    { key: "about_tl_3_company", value: "Startup fintech", group: "about" },
    { key: "about_tl_3_desc", value: "Diseñé e implementé APIs RESTful con Node.js y MySQL. Construí microservicios para procesamiento de pagos.", group: "about" },

    // ─── CONTACT ───
    { key: "contact_label", value: "Contacto", group: "contact" },
    { key: "contact_title", value: "¿Listo para empezar?", group: "contact" },
    { key: "contact_subtitle", value: "Cuéntame tu proyecto en 2 pasos. Te respondo personalmente y la primera consulta es gratis.", group: "contact" },
    { key: "contact_email", value: "rijarwow@gmail.com", group: "contact" },
    { key: "contact_whatsapp", value: "584262931869", group: "contact" },
    { key: "contact_whatsapp_message", value: "¡Hola Caskiuz! 👋 Me gustaría conversar sobre un proyecto.", group: "contact" },
    { key: "contact_linkedin_url", value: "https://www.linkedin.com/in/ricardo-agelvis-9489a9370", group: "contact" },
    { key: "contact_linkedin_label", value: "Conecta conmigo", group: "contact" },
    { key: "contact_location", value: "Remoto — Trabajo con clientes de todo el mundo", group: "contact" },
    { key: "contact_availability", value: "Lunes a Viernes, 9AM - 6PM (GMT-4)", group: "contact" },
    { key: "contact_whatsapp_card_title", value: "WhatsApp Directo", group: "contact" },
    { key: "contact_whatsapp_card_subtitle", value: "Respuesta el mismo día hábil", group: "contact" },
    { key: "contact_email_card_subtitle", value: "", group: "contact" },

    // ─── SERVICES ───
    { key: "services_label", value: "Servicios", group: "services" },
    { key: "services_title", value: "puedo hacer", group: "services" },
    { key: "services_subtitle", value: "Precios claros en USD. Elige por dónde empezar o cuéntame qué necesitas; si tu proyecto es más grande, también tengo un camino para eso.", group: "services" },
    {
      key: "services_data",
      value: JSON.stringify(defaultServices),
      group: "services",
    },

    // ─── SOCIAL & FOOTER ───
    { key: "social_github_url", value: "https://github.com/caskiuz", group: "social" },
    { key: "social_github_label", value: "GitHub", group: "social" },
    { key: "social_linkedin_url", value: "https://www.linkedin.com/in/ricardo-agelvis-9489a9370", group: "social" },
    { key: "social_linkedin_label", value: "LinkedIn", group: "social" },
    { key: "social_twitter_url", value: "", group: "social" },
    { key: "social_twitter_label", value: "Twitter", group: "social" },
    { key: "social_youtube_url", value: "", group: "social" },
    { key: "social_youtube_label", value: "YouTube", group: "social" },
    { key: "social_instagram_url", value: "", group: "social" },
    { key: "social_instagram_label", value: "Instagram", group: "social" },
    { key: "footer_copyright", value: "© 2024 Caskiuz. Todos los derechos reservados.", group: "social" },
    { key: "footer_built_with", value: "Built with Next.js, TailwindCSS & ❤️", group: "social" },

    // ─── RED DE AFILIADOS ───
    { key: "affiliates_tagline", value: "Gana hasta 40% de comisión vendiendo servicios digitales", group: "affiliates" },
    { key: "affiliates_hero_title", value: "Convierte tu audiencia en ingresos", group: "affiliates" },
    { key: "affiliates_hero_subtitle", value: "Únete gratis, comparte tu link único y cobra en USDT, USDC, BTC o Binance Pay por cada venta que refieras.", group: "affiliates" },
    { key: "affiliates_min_withdrawal", value: "15", group: "affiliates" },
    { key: "affiliates_seo_note", value: "Red de afiliados oficial de Caskiuz: gana comisiones promocionando desarrollo web, apps móviles, e-commerce, dashboards, integración IA y servicios SEO.", group: "affiliates" },
    { key: "affiliates_telegram_url", value: "https://t.me/+WSCZuhkg-RA4NjNh", group: "affiliates" },
    { key: "affiliates_whatsapp_url", value: "https://chat.whatsapp.com/Bz942OBMdpC09rslaRviws", group: "affiliates" },
    { key: "affiliates_zoom_url", value: "", group: "affiliates" },

    // ─── MÉTODOS DE PAGO (clientes — configurables en el admin) ───
    { key: "payments_zelle", value: "", group: "payments" },
    { key: "payments_paypal", value: "", group: "payments" },
    { key: "payments_binance", value: "", group: "payments" },
    { key: "payments_western_union_name", value: "", group: "payments" },
    { key: "payments_western_union_country", value: "", group: "payments" },
    { key: "payments_wallet_usdt_trc20", value: "", group: "payments" },
    { key: "payments_wallet_usdt_bep20", value: "", group: "payments" },
    { key: "payments_wallet_usdc_trc20", value: "", group: "payments" },
    { key: "payments_wallet_btc", value: "", group: "payments" },
    { key: "payments_wallet_extra", value: "", group: "payments" },
    { key: "payments_usd_ves_rate", value: "", group: "payments" },
  ];

  for (const config of configs) {
    await prisma.siteConfig.upsert({
      where: { key: config.key },
      update: { value: config.value, group: config.group },
      create: { key: config.key, value: config.value, group: config.group },
    });
  }

  console.log(`✅ ${configs.length} configuraciones insertadas.`);
  console.log("🌱 Seed completado exitosamente.");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
