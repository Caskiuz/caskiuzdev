"use client";

import type { ReactNode } from "react";
import { useReferralCode, appendReferralCode } from "@/lib/referral-cookie";

/**
 * Enlace a WhatsApp que añade el código de referido del visitante (si llegó
 * por un afiliado) y deja una marca data-cta para saber desde dónde se pulsó.
 * Se usa desde componentes de servidor para no perder la atribución.
 */
export function WhatsAppCTA({
  phone,
  message,
  cta,
  className,
  children,
}: {
  phone: string;
  message: string;
  cta?: string;
  className?: string;
  children: ReactNode;
}) {
  const referralCode = useReferralCode();
  const href = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    appendReferralCode(message, referralCode)
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={cta}
      className={className}
    >
      {children}
    </a>
  );
}
