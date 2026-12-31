// Filtros de herramientas: gira la rueda (o desliza la fila en celular), resalta las tecnologías del área y actualiza el número.
import { repetirFila } from './filaInfinita';
import { prefiereMenosMovimiento } from './utilidades';
import { distanciaCircular, estiloEnRueda } from '@/utilidades/ruedaFiltros';

export function iniciarFiltros(seccion: HTMLElement): void {
  const lista = seccion.querySelector<HTMLElement>('[data-filtros]');
  if (!lista) return;
  // Se guardan los originales antes de repetir la fila para el celular.
  const filtros = [...lista.querySelectorAll<HTMLButtonElement>('[data-filtro]')];
  const tecnologias = [...seccion.querySelectorAll<HTMLElement>('[data-area]')];
  const numero = seccion.querySelector('[data-numero]');
  const descripcion = seccion.querySelector('[data-descripcion]');

  /** Coloca cada filtro en la rueda tomando el camino más corto, por eso parece un bucle. */
  const girarRueda = (elegido: number) => {
    filtros.forEach((filtro, i) => {
      const estilo = estiloEnRueda(distanciaCircular(elegido, i, filtros.length));
      Object.entries(estilo).forEach(([variable, valor]) => filtro.style.setProperty(variable, valor));
    });
    // Las copias de la fila infinita se marcan igual que su original.
    lista.querySelectorAll<HTMLElement>('[data-filtro]').forEach((filtro) => {
      filtro.setAttribute('aria-pressed', String(filtro.dataset.filtro === filtros[elegido]?.dataset.filtro));
    });
  };

  /** En celular, desliza la fila para centrar el filtro elegido. En la rueda no hay nada que deslizar. */
  const centrarEnFila = (filtro: HTMLElement) => {
    const [caja, marco] = [filtro.getBoundingClientRect(), lista.getBoundingClientRect()];
    const izquierda = caja.left + caja.width / 2 - (marco.left + marco.width / 2);
    lista.scrollBy({ left: izquierda, behavior: prefiereMenosMovimiento() ? 'instant' : 'smooth' });
  };

  /** Deja a color las tecnologías del área elegida y apaga el resto. */
  const resaltar = (area: string | undefined) => {
    tecnologias.forEach((tecnologia) => {
      const coincide = tecnologia.dataset.area === area;
      tecnologia.dataset.estado = area === 'todo' ? 'normal' : coincide ? 'resaltada' : 'apagada';
    });
  };

  const elegir = (tocado: HTMLElement) => {
    const indice = filtros.findIndex((filtro) => filtro.dataset.filtro === tocado.dataset.filtro);
    const filtro = filtros[indice];
    if (!filtro) return;
    const antes = tocado.getBoundingClientRect().left;
    girarRueda(indice);
    if (matchMedia('(max-width: 39.99rem)').matches) {
      // Las pastillas cambian de ancho al elegir: se compensa para que la tocada no salte.
      lista.scrollLeft += tocado.getBoundingClientRect().left - antes;
      centrarEnFila(tocado);
    }
    const { filtro: area, cantidad } = filtro.dataset;
    // Con "skills" el CSS oculta los logos y muestra las habilidades girando.
    const esSkills = area === 'skills';
    seccion.dataset.vista = esSkills ? 'skills' : 'logos';
    if (!esSkills) resaltar(area);
    if (numero) numero.textContent = cantidad ?? '';
    if (descripcion) descripcion.textContent = filtro.dataset.texto ?? '';
  };

  lista.addEventListener('click', (evento) => {
    const tocado = (evento.target as Element).closest<HTMLElement>('[data-filtro]');
    if (tocado) elegir(tocado);
  });
  repetirFila(lista);
}
