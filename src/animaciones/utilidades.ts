// Funciones pequeñas que comparten las animaciones.

/** true si la persona pidió menos movimiento en su sistema. */
export const prefiereMenosMovimiento = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Mantiene un número entre un mínimo y un máximo. */
export const limitar = (valor: number, minimo = 0, maximo = 1): number => Math.min(maximo, Math.max(minimo, valor));

/** Ejecuta una acción una sola vez, cuando el elemento está por entrar en pantalla. */
export function alAparecer(elemento: Element, accion: () => void, margen = '0px'): void {
  const observador = new IntersectionObserver(
    (entradas) => {
      if (!entradas.some((entrada) => entrada.isIntersecting)) return;
      observador.disconnect();
      accion();
    },
    { rootMargin: margen },
  );
  observador.observe(elemento);
}

/** Avisa al hacer scroll o cambiar el tamaño, como máximo una vez por cuadro. */
export function alDesplazar(accion: () => void): void {
  let pendiente = false;
  const programar = () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => {
      pendiente = false;
      accion();
    });
  };
  addEventListener('scroll', programar, { passive: true });
  addEventListener('resize', programar, { passive: true });
  programar();
}
