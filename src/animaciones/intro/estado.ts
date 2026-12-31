// Estado de la pantalla de inicio, compartido con las animaciones que deben esperarla.
const EVENTO_FIN = 'intro:fin';
const raiz = document.documentElement;

export const introActiva = (): boolean => raiz.dataset.intro === 'activa';

/** Marca la intro como terminada y avisa a quien estaba esperando. */
export function terminarIntro(): void {
  if (!introActiva()) return;
  delete raiz.dataset.intro;
  document.dispatchEvent(new Event(EVENTO_FIN));
}

/** Ejecuta la acción cuando termine la intro, o de inmediato si no hay. */
export function alTerminarIntro(accion: () => void): void {
  if (introActiva()) document.addEventListener(EVENTO_FIN, accion, { once: true });
  else accion();
}
