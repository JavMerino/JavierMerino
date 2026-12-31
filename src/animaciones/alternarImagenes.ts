// Alterna las imágenes de una tarjeta: muestra una, espera y pasa a la siguiente.
// El fundido está en CapturaProyecto.astro.
import { prefiereMenosMovimiento } from './utilidades';

const SEGUNDOS_POR_IMAGEN = 5;

export function alternarImagenes(marco: HTMLElement): void {
  const imagenes = [...marco.querySelectorAll('img')];
  // Con menos movimiento se queda la primera imagen.
  if (imagenes.length < 2 || prefiereMenosMovimiento()) return;
  let actual = 0;
  let temporizador = 0;

  const siguiente = () => {
    actual = (actual + 1) % imagenes.length;
    imagenes.forEach((imagen, i) => imagen.toggleAttribute('data-visible', i === actual));
  };

  // Solo trabaja mientras la tarjeta está en pantalla.
  new IntersectionObserver(([entrada]) => {
    clearInterval(temporizador);
    if (entrada?.isIntersecting) temporizador = window.setInterval(siguiente, SEGUNDOS_POR_IMAGEN * 1000);
  }).observe(marco);
}
