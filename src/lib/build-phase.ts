import { PHASE_PRODUCTION_BUILD } from "next/constants";

/**
 * En el build no siempre hay base de datos (Aiven puede estar caída o sin
 * acceso desde el builder). Las páginas se generan con los valores por defecto
 * y, cuando la base vuelve, las rutas ISR/dinámicas los reemplazan.
 */
export function isBuildPhase(): boolean {
  return process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;
}
