/**
 * Lectura única de los precios escritos en las tarjetas de servicio.
 *
 * Los precios se guardan como texto editable desde el admin ("Desde $299 USD",
 * "Setup $199 + $49/mes", "Desde $1,500 USD"...). Aquí se extrae el monto base
 * que usan el catálogo público y el panel de afiliados para estimar comisiones.
 */

export interface ParsedServicePrice {
  /** Monto sobre el que se estima la comisión. */
  amount: number | null;
  /** Mensualidad si el precio la incluye (setup + mensualidad). */
  monthlyAmount: number | null;
  /** El monto base es una mensualidad (no un setup o pago único). */
  isMonthly: boolean;
  /** El precio publicado dice "Desde". */
  isFrom: boolean;
  /** No hay monto en el texto (precio a medida). */
  isCustom: boolean;
  basis: "setup" | "month" | "once" | "custom";
}

export function parseServicePrice(price: string): ParsedServicePrice {
  const text = (price || "").replace(/,/g, "");
  const amounts = [...text.matchAll(/\$\s*(\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]));
  const mentionsMonthly = /\/\s*mes\b|mensual/i.test(text);
  const isFrom = /\bdesde\b/i.test(text);

  if (amounts.length === 0) {
    return {
      amount: null,
      monthlyAmount: null,
      isMonthly: false,
      isFrom,
      isCustom: true,
      basis: "custom",
    };
  }

  // "Setup $199 + $49/mes": la comisión base es el setup; se muestra aparte la mensualidad.
  if (mentionsMonthly && amounts.length >= 2) {
    return {
      amount: amounts[0],
      monthlyAmount: amounts[1],
      isMonthly: false,
      isFrom,
      isCustom: false,
      basis: "setup",
    };
  }

  // "Desde $49 USD/mes": el único monto es la mensualidad.
  if (mentionsMonthly) {
    return {
      amount: amounts[0],
      monthlyAmount: amounts[0],
      isMonthly: true,
      isFrom,
      isCustom: false,
      basis: "month",
    };
  }

  return {
    amount: amounts[0],
    monthlyAmount: null,
    isMonthly: false,
    isFrom,
    isCustom: false,
    basis: "once",
  };
}
