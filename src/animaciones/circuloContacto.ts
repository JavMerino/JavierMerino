// Círculo rojo de Contacto: crece desde abajo a medida que la sección entra en pantalla.
import { alDesplazar, limitar, prefiereMenosMovimiento } from './utilidades';

/** Parte de la pantalla que hay que recorrer para que el círculo cubra todo. */
const RECORRIDO = 0.8;

export function iniciarCirculo(seccion: HTMLElement): void {
  alDesplazar(() => {
    const visible = (innerHeight - seccion.getBoundingClientRect().top) / (innerHeight * RECORRIDO);
    const avance = prefiereMenosMovimiento() ? Number(visible > 0) : limitar(visible);
    seccion.style.setProperty('--radio', `${avance * 150}%`);
  });
}
