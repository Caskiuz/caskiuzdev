import { getSiteConfig } from "@/lib/site-config";
import { mergeServices, type ServiceItem } from "@/lib/services-defaults";

/**
 * Única forma de leer el catálogo publicado a partir de site_config.
 * La web pública, la landing de afiliados y el panel de afiliados deben usar
 * esta misma lectura para que un cambio de precio no se desincronice.
 */
export function parseServicesData(raw?: string | null): ServiceItem[] {
  if (!raw) return mergeServices([]);
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return mergeServices(parsed as ServiceItem[]);
    }
  } catch {
    // JSON inválido en la DB: se usa el catálogo por defecto.
  }
  return mergeServices([]);
}

export async function getPublishedServices(): Promise<ServiceItem[]> {
  const config = await getSiteConfig();
  return parseServicesData(config["services_data"]);
}
