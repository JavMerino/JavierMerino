// Calcula la posición, el estirado y la curva de cada letra gigante, y el recorrido de la brocha que la pinta.

/** Lienzo del SVG del título, en unidades propias del dibujo. */
export const LIENZO = { ancho: 1160, arriba: -78, alto: 254, lineaBase: 141, tamanoFuente: 210 } as const;

/** Forma de la palabra. Con estirado 1, caída 0 e inclinación 0 las letras quedan normales y rectas. */
const FORMA = {
  /** Cuánto se alargan hacia arriba. */
  estirado: 1.62,
  /** Cuánto bajan las letras de los extremos respecto al centro. */
  caida: 24,
  /** Grados que se abren hacia afuera las letras de los extremos. */
  inclinacion: 7,
};

/** Ancho de cada letra en Passion One 900 a 210 px. Agrega aquí las letras de palabras nuevas. */
const ANCHO_LETRA: Record<string, number> = {
  A: 137.97, B: 130.82, C: 96.6, D: 132.09, E: 101.01, F: 98.7, I: 65.94, K: 137.13,
  L: 83.58, N: 135.24, O: 139.02, P: 123.06, R: 129.15, T: 100.38,
};

export interface LetraPincel {
  letra: string;
  x: number;
  ancho: number;
  /** Camino SVG que sigue la brocha. */
  trazo: string;
  grosor: number;
  /** Transformación SVG que la estira y la coloca sobre el arco. */
  arco: string;
}

/** Estira una letra desde su base y la acomoda en un arco suave según su distancia al centro. */
function colocarEnArco(centro: number): string {
  const mitad = LIENZO.ancho / 2;
  /** -1 en el borde izquierdo, 0 en el centro y 1 en el derecho. */
  const lado = (centro - mitad) / mitad;
  const y = LIENZO.lineaBase + FORMA.caida * lado ** 2;
  return [
    `translate(${centro.toFixed(2)} ${y.toFixed(2)})`,
    `rotate(${(FORMA.inclinacion * lado).toFixed(2)})`,
    `scale(1 ${FORMA.estirado})`,
    `translate(${(-centro).toFixed(2)} ${-LIENZO.lineaBase})`,
  ].join(' ');
}

/** La I es angosta: la brocha va de lado a lado en pasadas cortas, de arriba hacia abajo. */
function trazoAngosto(x: number, ancho: number): string {
  const izquierda = x + ancho * 0.16;
  const derecha = x + ancho * 0.87;
  const pasadas = [6, 62, 118].map(
    (y) => `L${derecha} ${y + 6} Q${derecha + 4} ${y + 13} ${derecha} ${y + 28} L${izquierda} ${y + 34} Q${izquierda - 4} ${y + 41} ${izquierda} ${y + 56}`,
  );
  return `M${izquierda} 6 ${pasadas.join(' ')}`;
}

/** El resto de letras: la brocha baja y sube tres veces, avanzando hacia la derecha. */
function trazoAncho(x: number, ancho: number): string {
  const paso = ancho * 0.296;
  const inicio = x + ancho * 0.215;
  return [0, 1, 2]
    .map((n) => {
      const columna = inicio + paso * n;
      return `${n === 0 ? 'M' : 'L'}${columna.toFixed(1)} -2 L${(columna + 4).toFixed(1)} 152`;
    })
    .join(' ');
}

/** Convierte una palabra en letras centradas en el lienzo, listas para pintar. */
export function maquetarPalabra(palabra: string): LetraPincel[] {
  const anchos = [...palabra].map((letra) => {
    const ancho = ANCHO_LETRA[letra];
    if (!ancho) throw new Error(`Falta el ancho de la letra "${letra}" en ANCHO_LETRA.`);
    return ancho;
  });
  const total = anchos.reduce((suma, ancho) => suma + ancho, 0);
  let x = (LIENZO.ancho - total) / 2;

  return [...palabra].map((letra, i) => {
    const ancho = anchos[i]!;
    const actual = {
      letra,
      x,
      ancho,
      trazo: letra === 'I' ? trazoAngosto(x, ancho) : trazoAncho(x, ancho),
      grosor: letra === 'I' ? 40 : ancho * 0.54,
      arco: colocarEnArco(x + ancho / 2),
    };
    x += ancho;
    return actual;
  });
}
