// Puntos y encuadres del mapa, en coordenadas del dibujo public/mapa/america.svg (1000 x 900).
import type { IdEncuadre, IdPin } from '@/tipos';

/** Cada encuadre mueve (x, y) y amplía (escala) el dibujo para centrar un lugar. */
export const encuadres: Record<IdEncuadre, { x: number; y: number; escala: number }> = {
  america: { x: 49.25, y: -127.98, escala: 0.8505 },
  peru: { x: -1710.41, y: -2360.59, escala: 4.1904 },
  mexico: { x: -254.84, y: -519.11, escala: 2.9032 },
  piura: { x: -12562.17, y: -16952.9, escala: 27.5759 },
  castilla: { x: -53652, y: -71659.66, escala: 114.2857 },
  jalisco: { x: -3751.7, y: -5892.95, escala: 17.2483 },
};

export const pines: { id: IdPin; x: number; y: number; titulo: string; detalle: string; ancho: number; enVistaGeneral: boolean }[] = [
  { id: 'piura', x: 473.68, y: 631.09, titulo: 'Piura, Perú', detalle: 'Álvarez Bohl y Mabtics', ancho: 330, enVistaGeneral: true },
  { id: 'unp', x: 473.83, y: 630.96, titulo: 'Universidad Nacional de Piura', detalle: 'Castilla, Piura', ancho: 458, enVistaGeneral: false },
  { id: 'guadalajara', x: 246.5, y: 367.74, titulo: 'Guadalajara, Jalisco', detalle: 'Smarttie Digital Labs, remoto', ancho: 390, enVistaGeneral: true },
];

/** Ciudades de referencia que aparecen con el zoom cercano. */
export const ciudades = [
  { nombre: 'Sullana', x: 473.2, y: 628.03 },
  { nombre: 'Paita', x: 468.8, y: 630.05 },
  { nombre: 'Talara', x: 467.2, y: 624.93 },
  { nombre: 'Tumbes', x: 475.4, y: 614.8 },
  { nombre: 'Chiclayo', x: 481.63, y: 646.87 },
  { nombre: 'Trujillo', x: 489.8, y: 660.55 },
  { nombre: 'Lima', x: 509.48, y: 700.44 },
  { nombre: 'Puerto Vallarta', x: 227.55, y: 367.67 },
  { nombre: 'Tepic', x: 231.2, y: 358.79 },
  { nombre: 'Aguascalientes', x: 257.08, y: 354.74 },
  { nombre: 'León', x: 262.98, y: 362.58 },
  { nombre: 'Morelia', x: 268.11, y: 377.72 },
  { nombre: 'Colima', x: 242.8, y: 383.06 },
  { nombre: 'Monterrey', x: 276.68, y: 313.31 },
  { nombre: 'Ciudad de México', x: 288.67, y: 380.79 },
];

/** Línea punteada que une Piura con Guadalajara en la vista general. */
export const rutaRemota = 'M473.7 631.1 Q 300.1 469.4, 246.5 367.7';
