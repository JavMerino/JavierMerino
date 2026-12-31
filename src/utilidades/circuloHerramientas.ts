// Reparte las tecnologías alrededor del círculo, con un leve desorden intencional.

const CENTRO = 50;
/** Radios en porcentaje del contenedor: las tecnologías se alternan entre dos anillos. */
const RADIO_EXTERIOR = 41;
const RADIO_INTERIOR = 29.7;
/** Desvíos fijos (grados y porcentaje) para que no se vea como una cuadrícula perfecta. */
const DESVIO_ANGULO = [-3, 2, -1, 3];
const DESVIO_RADIO = [0.4, 0, -0.7, 0.9];
const INCLINACION = [-8, 6, -4, 9, -6, 4, -9, 5];

const ciclico = (lista: number[], i: number) => lista[i % lista.length] ?? 0;

/** Posición (en %) e inclinación del elemento i de un total. */
export function posicionEnCirculo(i: number, total: number) {
  const angulo = ((i * 360) / total + ciclico(DESVIO_ANGULO, i)) * (Math.PI / 180);
  const radio = (i % 2 === 0 ? RADIO_EXTERIOR : RADIO_INTERIOR) + ciclico(DESVIO_RADIO, i);
  return {
    izquierda: `${(CENTRO + Math.sin(angulo) * radio).toFixed(2)}%`,
    arriba: `${(CENTRO - Math.cos(angulo) * radio).toFixed(2)}%`,
    inclinacion: `${ciclico(INCLINACION, i)}deg`,
  };
}
