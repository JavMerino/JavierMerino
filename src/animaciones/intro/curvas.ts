// Curvas de movimiento de la intro. Reciben y devuelven un avance de 0 a 1.

export const mezclar = (desde: number, hasta: number, avance: number): number => desde + (hasta - desde) * avance;

/** Arranca rápido y frena: para partículas que llegan. */
export const frenar = (p: number): number => 1 - (1 - p) ** 4;

/** Acelera y frena: para los saltos del punto. */
export const saltar = (p: number): number => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
