// Fila horizontal sin fin: repite sus elementos a ambos lados y, cuando el deslizamiento se detiene,
// vuelve a la parte central. Como las copias son idénticas, el salto no se nota.

/** Copias de la lista a cada lado: alcanzan para un deslizamiento largo sin llegar al borde. */
const COPIAS_POR_LADO = 2;
/** Tiempo sin moverse para considerar que la fila se detuvo. */
const ESPERA = 160;

/** Copia decorativa: se puede tocar, pero el teclado y los lectores de pantalla solo usan la original. */
function copiar(elemento: Element): Element {
  const copia = elemento.cloneNode(true) as HTMLElement;
  copia.dataset.copia = '';
  copia.setAttribute('aria-hidden', 'true');
  copia.querySelectorAll('a, button').forEach((control) => control.setAttribute('tabindex', '-1'));
  // Evita que la copia tome el foco al tocarla.
  copia.addEventListener('mousedown', (evento) => evento.preventDefault());
  return copia;
}

export function repetirFila(fila: HTMLElement): void {
  const originales = [...fila.children] as HTMLElement[];
  const primero = originales[0];
  if (!primero) return;
  for (let i = 0; i < COPIAS_POR_LADO; i++) {
    // De una en una y con insertBefore/appendChild: los tipos de Cloudflare cambian before() y append() y la compilación falla.
    originales.forEach((el) => fila.insertBefore(copiar(el), primero));
    originales.forEach((el) => fila.appendChild(copiar(el)));
  }
  const primeraCopia = fila.children[0] as HTMLElement;

  /** Lleva la fila al mismo lugar visible, pero dentro de la lista original. */
  const volverAlCentro = () => {
    const vuelta = (primero.offsetLeft - primeraCopia.offsetLeft) / COPIAS_POR_LADO;
    if (vuelta <= 0) return; // Las copias están ocultas: en escritorio es una rueda.
    const inicio = primero.offsetLeft - parseFloat(getComputedStyle(fila).paddingLeft);
    const vueltasDeMas = Math.round((fila.scrollLeft - inicio) / vuelta);
    if (vueltasDeMas !== 0) fila.scrollLeft -= vueltasDeMas * vuelta;
  };

  let tocando = false;
  let temporizador = 0;
  const alDetenerse = () => {
    clearTimeout(temporizador);
    temporizador = window.setTimeout(() => !tocando && volverAlCentro(), ESPERA);
  };
  const marcarToque = (activo: boolean) => () => {
    tocando = activo;
    alDetenerse();
  };
  fila.addEventListener('scroll', alDetenerse, { passive: true });
  fila.addEventListener('touchstart', marcarToque(true), { passive: true });
  fila.addEventListener('touchend', marcarToque(false), { passive: true });
  fila.addEventListener('touchcancel', marcarToque(false), { passive: true });

  /** Al empezar, o al pasar de escritorio a celular, muestra el primer elemento. */
  const empezar = () => {
    fila.scrollLeft = primero.offsetLeft - parseFloat(getComputedStyle(fila).paddingLeft);
  };
  const celular = matchMedia('(max-width: 39.99rem)');
  if (celular.matches) {
    empezar();
    // La fuente puede llegar después y cambiar los anchos: se acomoda de nuevo si nadie la ha movido.
    const alInicio = fila.scrollLeft;
    void document.fonts.ready.then(() => fila.scrollLeft === alInicio && empezar());
  }
  celular.addEventListener('change', () => (celular.matches ? empezar() : (fila.scrollLeft = 0)));
}
