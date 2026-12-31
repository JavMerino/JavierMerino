// Une la lista de experiencias con el mapa: un clic abre una y el mapa viaja a su lugar.
import { crearMapa, type DestinoMapa } from './mapaAmerica';
import { alAparecer } from './utilidades';

const NINGUNA = -1;

export function iniciarTrayectoria(seccion: HTMLElement): void {
  const contenedorMapa = seccion.querySelector<HTMLElement>('[data-mapa]');
  const elementos = [...seccion.querySelectorAll<HTMLElement>('[data-experiencia]')];
  const fotos = [...seccion.querySelectorAll<HTMLElement>('[data-foto]')];
  if (!contenedorMapa) return;

  const mapa = crearMapa(contenedorMapa);
  const destinos = elementos.map((elemento) => JSON.parse(elemento.dataset.experiencia ?? 'null') as DestinoMapa);
  let activa = NINGUNA;

  /** Abre una experiencia (o la cierra si ya estaba abierta), cambia la foto y mueve el mapa. */
  const alternar = (indice: number) => {
    activa = indice === activa ? NINGUNA : indice;
    elementos.forEach((elemento, i) => {
      elemento.toggleAttribute('data-activa', i === activa);
      elemento.querySelector('button')?.setAttribute('aria-expanded', String(i === activa));
    });
    fotos.forEach((foto, i) => foto.toggleAttribute('data-visible', i === activa));
    mapa.viajar(destinos[activa] ?? null);
  };

  elementos.forEach((elemento, i) => elemento.querySelector('button')?.addEventListener('click', () => alternar(i)));
  // Si el mapa está oculto (celular) nunca "aparece", así que tampoco se descarga.
  alAparecer(contenedorMapa, () => void mapa.cargar(), '1200px');
  mapa.viajar(null);
}
