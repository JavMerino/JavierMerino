// Genera la animación CSS del carrusel curvo para cualquier cantidad de tarjetas.

/** Con menos tarjetas la curva se ve vacía, así que se repiten hasta llegar a este mínimo. */
const MINIMO_TARJETAS = 6;
const GRADOS_ENTRE_TARJETAS = 30;
const RADIO = 820;
export const SEGUNDOS_POR_TARJETA = 2.6;
/** Parte de cada turno en que la tarjeta queda quieta para poder leerla. */
const PAUSA = 0.4;

/** Aspecto según la distancia al centro: 0 es la tarjeta con foco. */
const ASPECTO = [
  { opacidad: 1, desenfoque: 0, saturacion: 1 },
  { opacidad: 0.55, desenfoque: 1.5, saturacion: 0.55 },
  { opacidad: 0.18, desenfoque: 3, saturacion: 0.55 },
  { opacidad: 0, desenfoque: 3, saturacion: 0.55 },
];

export function completarTarjetas<T>(lista: T[]): T[] {
  if (lista.length === 0) return [];
  const vueltas = Math.max(1, Math.ceil(MINIMO_TARJETAS / lista.length));
  return Array.from({ length: vueltas }, () => lista).flat();
}

/** Estilo de una tarjeta situada a "paso" lugares del centro (negativo = izquierda). */
function estilo(paso: number): string {
  const visible = Math.max(-3, Math.min(3, paso));
  const { opacidad, desenfoque, saturacion } = ASPECTO[Math.abs(visible)]!;
  const giro = visible * GRADOS_ENTRE_TARJETAS;
  return `transform:translateZ(-${RADIO}px) rotateY(${giro}deg) translateZ(${RADIO}px);opacity:${opacidad};filter:blur(${desenfoque}px) saturate(${saturacion})`;
}

/** Crea los @keyframes: la tarjeta sale por la izquierda, salta oculta y vuelve por la derecha. */
export function fotogramasCarrusel(nombre: string, total: number): string {
  const turno = 100 / total;
  const mitad = Math.floor(total / 2);
  const cuadros: string[] = [];
  for (let i = 0; i <= total; i++) {
    const inicio = i * turno;
    const fin = Math.min(100, inicio + turno * PAUSA);
    const paso = i <= mitad ? -i : total - i;
    cuadros.push(`${inicio.toFixed(3)}%,${fin.toFixed(3)}%{${estilo(paso)}}`);
    if (i === mitad) cuadros.push(`${(fin + 0.02).toFixed(3)}%{${estilo(3)}}`);
  }
  return `@keyframes ${nombre}{${cuadros.join('')}}`;
}
