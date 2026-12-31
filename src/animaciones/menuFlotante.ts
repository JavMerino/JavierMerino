// Menú flotante: se esconde al bajar y vuelve al subir. El movimiento está en BarraNavegacion.astro.
import { alDesplazar } from './utilidades';

/** Cerca del inicio de la página el menú siempre se ve. */
const ZONA_SUPERIOR = 80;
/** Movimientos más cortos se ignoran, para que no parpadee con un scroll tembloroso. */
const MOVIMIENTO_MINIMO = 8;

export function iniciarMenu(menu: HTMLElement): void {
  let anterior = scrollY;

  alDesplazar(() => {
    // Safari rebota por encima del inicio y da valores negativos: se tratan como 0.
    const actual = Math.max(0, scrollY);
    const enElInicio = actual < ZONA_SUPERIOR;
    if (!enElInicio && Math.abs(actual - anterior) < MOVIMIENTO_MINIMO) return;
    menu.toggleAttribute('data-oculto', !enElInicio && actual > anterior);
    anterior = actual;
  });
}
