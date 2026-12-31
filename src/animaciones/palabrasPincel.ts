// Rota las palabras gigantes del inicio: una sale volando mientras la siguiente se pinta con brocha.
import { alTerminarIntro } from './intro/estado';
import { prefiereMenosMovimiento } from './utilidades';

const DURACION_PALABRA = 4000;
/** Tiempos que deben coincidir con las animaciones CSS de PalabrasPincel.astro. */
const DURACION_PINTADO = 1500;
const DURACION_SALIDA = 700;

type Estado = 'pintando' | 'lista' | 'saliendo';

export function iniciarPalabras(contenedor: Element): void {
  const palabras = [...contenedor.querySelectorAll<SVGGElement>('[data-palabra]')];
  if (palabras.length === 0) return;
  let actual = 0;

  /** Cambia el estado de una palabra; el CSS se encarga de animarla. */
  const cambiar = (palabra: SVGGElement | undefined, estado?: Estado) => {
    if (!palabra) return;
    if (estado) palabra.dataset.estado = estado;
    else delete palabra.dataset.estado;
  };

  /** Pinta una palabra y, al terminar, le quita la máscara para que quede completa y ligera. */
  const pintar = (palabra: SVGGElement | undefined) => {
    cambiar(palabra, 'pintando');
    setTimeout(() => cambiar(palabra, 'lista'), DURACION_PINTADO);
  };

  const siguiente = () => {
    if (document.hidden) return;
    const anterior = palabras[actual];
    cambiar(anterior, 'saliendo');
    setTimeout(() => cambiar(anterior), DURACION_SALIDA);
    actual = (actual + 1) % palabras.length;
    pintar(palabras[actual]);
  };

  // Con menos movimiento se queda fija la primera palabra.
  if (prefiereMenosMovimiento()) return cambiar(palabras[0], 'lista');

  alTerminarIntro(() => {
    pintar(palabras[0]);
    if (palabras.length > 1) setInterval(siguiente, DURACION_PALABRA);
  });
}
