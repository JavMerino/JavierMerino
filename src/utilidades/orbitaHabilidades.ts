// Recorrido de las etiquetas de "Skills" alrededor del número.

/** Tramos en que se divide la vuelta: con más, la curva es más suave. */
const TRAMOS = 60;
/** Cuánto más rápido pasan por arriba y por abajo, donde las etiquetas anchas se encimarían. Entre 0 y 0.5. */
const IMPULSO = 0.24;

/** Crea los @keyframes de una vuelta. El tamaño del óvalo lo dan --radio-x y --radio-y en el CSS. */
export function fotogramasOrbita(nombre: string): string {
  const cuadros = Array.from({ length: TRAMOS + 1 }, (_, i) => {
    const avance = i / TRAMOS;
    const angulo = 2 * Math.PI * avance + IMPULSO * Math.sin(4 * Math.PI * avance);
    const x = Math.sin(angulo).toFixed(4);
    const y = (-Math.cos(angulo)).toFixed(4);
    return `${(avance * 100).toFixed(3)}%{translate:calc(var(--radio-x)*${x}) calc(var(--radio-y)*${y})}`;
  });
  return `@keyframes ${nombre}{${cuadros.join('')}}`;
}
