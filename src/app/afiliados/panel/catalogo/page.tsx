import { requireAffiliate } from "@/lib/affiliate-auth";
import { getSiteConfigByGroup } from "@/lib/site-config";
import { getPublishedServices } from "@/lib/services-config";
import { parseServicePrice } from "@/lib/service-pricing";
import { getTierInfo, formatUsd } from "@/lib/affiliate";
import { getClientPaymentMethods } from "@/lib/payments";
import {
  CLIENT_PAYMENT_ICONS,
  CLIENT_ICON_CLASS_SM,
} from "@/components/ui/payment-icons";
import { TrendingUp, Link2, Info } from "lucide-react";
import Link from "next/link";
import { SectionGuide } from "@/components/affiliates/panel/section-guide";

export default async function CatalogPage() {
  const affiliate = await requireAffiliate();
  const tier = getTierInfo(affiliate.tier);

  const groups = await getSiteConfigByGroup();
  const paymentMethods = getClientPaymentMethods(groups["payments"] ?? {});
  const paymentDetails = paymentMethods.filter((m) => m.detail);
  // Mismo origen que la web pública y la landing de afiliados: un cambio de
  // precio del admin se refleja al instante en este catálogo y su comisión.
  const services = await getPublishedServices();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Catálogo de ofertas</h1>
        <p className="text-muted-foreground mt-1">
          Tu comisión actual:{" "}
          <strong className="text-aff-cyan">
            {tier.emoji} {Math.round(tier.rate * 100)}%
          </strong>{" "}
          sobre el monto cobrado. Sube de nivel con más ventas referidas.
        </p>
      </div>

      <SectionGuide
        pageKey="catalogo"
        title="Conoce qué vendes y cuánto ganas"
        intro="Aquí están los servicios que promocionas y la comisión que te deja cada uno según tu nivel."
        steps={[
          "Mira los servicios y tu comisión estimada en cada tarjeta.",
          "Crea un link directo al servicio que más le sirva a tu audiencia.",
          "Compártelo: si tu cliente paga, la comisión es tuya.",
        ]}
        helpHref="/afiliados/panel/ayuda#catalogo"
      />

      <div className="metal-card rounded-2xl p-4 flex gap-3 text-sm text-muted-foreground">
        <Info className="w-4 h-4 text-aff-cyan shrink-0 mt-0.5" />
        <p>
          Precios y comisiones salen de la misma lista que la web pública. La comisión se
          calcula sobre dinero cobrado y registrado; si un servicio tiene mensualidad, la
          estimación mensual se muestra aparte.
        </p>
      </div>

      {/* Métodos de pago que aceptamos de tus clientes */}
      <div className="metal-card rounded-2xl p-5">
        <p className="text-sm font-bold mb-3">💳 ¿Cómo pagan tus clientes?</p>
        <div className="flex flex-wrap gap-2">
          {paymentMethods.map((method) => {
            const Icon = CLIENT_PAYMENT_ICONS[method.id];
            return (
              <span
                key={method.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-border text-muted-foreground"
              >
                {Icon ? (
                  <Icon className={CLIENT_ICON_CLASS_SM[method.id] ?? CLIENT_ICON_CLASS_SM.default} />
                ) : null}
                {method.label}
              </span>
            );
          })}
        </div>
        {paymentDetails.length > 0 && (
          <div className="mt-3 space-y-1.5">
            {paymentDetails.map((method) => (
              <p key={method.id} className="text-xs text-aff-cyan break-all">
                💳 {method.label}: {method.detail}
              </p>
            ))}
          </div>
        )}
        <p className="text-xs text-muted-foreground mt-3">
          El esquema es 50% de anticipo y 50% al finalizar. Comparte estos datos con tus
          referidos para que paguen al instante. Tu comisión se te paga aparte, en USDT,
          USDC, BTC, Binance Pay, PayPal o método local según tu país.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {services.map((service) => {
          const parsed = parseServicePrice(service.price);
          const commission = parsed.amount !== null ? parsed.amount * tier.rate : null;
          return (
            <div key={service.id} className="metal-card rounded-2xl p-5 flex flex-col">
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-bold leading-snug">{service.title}</h3>
                {service.popular && (
                  <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold text-white bg-gradient-to-r from-aff-blue to-aff-cyan">
                    POPULAR
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                {service.description}
              </p>
              <div className="mt-auto space-y-3">
                <p className="text-sm font-semibold">{service.price}</p>
                {commission !== null ? (
                  <div className="rounded-xl bg-aff-blue/5 border border-aff-blue/15 p-3">
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1 mb-1">
                      <TrendingUp className="w-3 h-3 text-aff-cyan" /> Tu comisión estimada
                    </p>
                    <p className="text-lg font-bold text-aff-cyan">
                      {formatUsd(commission)}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {parsed.basis === "setup"
                        ? `sobre el setup (${Math.round(tier.rate * 100)}%)`
                        : parsed.basis === "month"
                          ? `por mes (${Math.round(tier.rate * 100)}%)`
                          : `sobre el precio base (${Math.round(tier.rate * 100)}%)`}
                    </p>
                    {parsed.basis === "setup" && parsed.monthlyAmount !== null && (
                      <p className="text-[11px] text-aff-cyan mt-2">
                        + {formatUsd(parsed.monthlyAmount * tier.rate)}/mes sobre la mensualidad
                        ({formatUsd(parsed.monthlyAmount)}/mes)
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl bg-aff-blue/5 border border-aff-blue/15 p-3">
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1 mb-1">
                      <TrendingUp className="w-3 h-3 text-aff-cyan" /> Tu comisión
                    </p>
                    <p className="text-sm font-bold text-aff-cyan">
                      {Math.round(tier.rate * 100)}% del monto final
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      Proyecto a medida: el monto se define en la propuesta.
                    </p>
                  </div>
                )}
                <Link
                  href="/afiliados/panel/enlaces"
                  className="inline-flex items-center gap-1.5 text-xs text-aff-cyan hover:underline"
                >
                  <Link2 className="w-3.5 h-3.5" /> Crear link para este servicio
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
