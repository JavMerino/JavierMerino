// Matemática de la rueda de filtros: la usan el HTML inicial y la animación del navegador.

const SEPARACION = 50;
const DESPLAZAMIENTO = 34;

/** Distancia más corta entre dos lugares de una lista que da la vuelta. */
export function distanciaCircular(desde: number, hasta: number, total: number): number {
  const distancia = (((hasta - desde) % total) + total) % total;
  return distancia >= total / 2 ? distancia - total : distancia;
}

/** Variables CSS de un filtro según su distancia al elegido: más lejos, más corrido y más tenue. */
export function estiloEnRueda(distancia: number): Record<`--rueda-${string}`, string> {
  const lejania = Math.abs(distancia);
  const visible = lejania <= 2.4;
  return {
    '--rueda-x': `${lejania * DESPLAZAMIENTO}px`,
    '--rueda-y': `${distancia * SEPARACION}px`,
    '--rueda-opacidad': visible ? String(Math.max(0, 1 - lejania * 0.22)) : '0',
    '--rueda-visibilidad': visible ? 'visible' : 'hidden',
  };
}
