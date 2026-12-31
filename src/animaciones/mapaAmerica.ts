// Mapa de Trayectoria: carga el dibujo, viaja (zoom) entre lugares y enciende país, pin y ciudades.
import { encuadres } from '@/datos/mapa';
import type { IdEncuadre, IdPin } from '@/tipos';
import { prefiereMenosMovimiento } from './utilidades';

export interface DestinoMapa {
  pais: 'peru' | 'mexico';
  encuadre: IdEncuadre;
  pin: IdPin;
  ruta: string;
}

/** Cuánto espera en el país antes de acercarse a la ciudad. */
const ESPERA_EN_PAIS = 1150;
const RUTA_INICIAL = 'América';

export interface Mapa {
  /** Descarga el dibujo del mapa. Se llama cuando la sección está cerca. */
  cargar: () => Promise<void>;
  /** Viaja a un destino; null vuelve a la vista de toda América. */
  viajar: (destino: DestinoMapa | null) => void;
}

export function crearMapa(contenedor: HTMLElement): Mapa {
  const capas = contenedor.querySelector<SVGGElement>('[data-capas]');
  const mundo = contenedor.querySelector<SVGGElement>('[data-mundo]');
  const ruta = contenedor.querySelector('[data-ruta]');
  const tramas = contenedor.querySelectorAll('pattern');
  let paisActual: string | undefined;
  let temporizador = 0;

  /** Mueve el dibujo. --inversa mantiene pines y textos del mismo tamaño con cualquier zoom. */
  const encuadrar = (id: IdEncuadre) => {
    const { x, y, escala } = encuadres[id];
    if (mundo) mundo.style.transform = `translate(${x}px, ${y}px) scale(${escala})`;
    contenedor.style.setProperty('--inversa', String(1 / escala));
    tramas.forEach((trama) => trama.setAttribute('patternTransform', `scale(${1 / escala})`));
    const esCercano = id !== 'america' && id !== 'peru' && id !== 'mexico';
    contenedor.dataset.vista = id === 'america' ? 'general' : esCercano ? 'ciudad' : 'pais';
  };

  const viajar = (destino: DestinoMapa | null) => {
    clearTimeout(temporizador);
    if (ruta) ruta.textContent = destino?.ruta ?? RUTA_INICIAL;
    const mismoPais = destino?.pais === paisActual;
    paisActual = destino?.pais;
    contenedor.dataset.pais = destino?.pais ?? '';
    contenedor.dataset.pin = destino?.pin ?? '';

    if (!destino) return encuadrar('america');
    // Dentro del mismo país va directo; si cambia de país, primero lo muestra completo.
    if (mismoPais || prefiereMenosMovimiento()) return encuadrar(destino.encuadre);
    encuadrar(destino.pais);
    temporizador = window.setTimeout(() => encuadrar(destino.encuadre), ESPERA_EN_PAIS);
  };

  const cargar = async () => {
    const respuesta = await fetch('/mapa/america.svg');
    if (!respuesta.ok || !capas) return;
    const dibujo = new DOMParser().parseFromString(await respuesta.text(), 'image/svg+xml');
    capas.replaceChildren(...dibujo.documentElement.children);
  };

  return { cargar, viajar };
}

