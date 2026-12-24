import { getSiteConfig } from "@/lib/site-config";
import { parseServicesData } from "@/lib/services-config";
import { ServicesEditor } from "./services-editor";

export const dynamic = "force-dynamic";

export default async function ServicesSettingsPage() {
  const config = await getSiteConfig();

  // Servicios efectivos: los guardados en la BD combinados con los por defecto
  // (misma lógica que la web pública, para que el editor nunca aparezca vacío).
  const services = parseServicesData(config["services_data"]);

  return (
    <div className="p-6 sm:p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">
          Editar <span className="gradient-text">Servicios</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          Agrega, edita o elimina los servicios que aparecen en la web. Los
          cambios se guardan al hacer clic en Guardar. El catálogo de afiliados y su
          comisión usan estos mismos precios.
        </p>
      </div>
      <ServicesEditor initialServices={services} />
    </div>
  );
}

export type { ServiceItem } from "@/lib/services-defaults";
