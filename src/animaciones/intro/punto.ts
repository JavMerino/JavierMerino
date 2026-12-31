// El punto rojo que busca su lugar: prueba la I de JAVIER, la I de MERINO y termina como punto final.
import { limitar } from '../utilidades';
import type { Composicion } from './composicion';
import { mezclar, saltar } from './curvas';
import { TIEMPOS as T } from './tiempos';

interface EstadoPunto {
  x: number;
  y: number;
  /** Aplastamiento al caer (positivo) o estiramiento al saltar (negativo). */
  aplastado: number;
  giro: number;
  /** Opacidad del signo "?". */
  duda: number;
}

/** El punto flota sobre una I, aparece "?" y niega con la cabeza porque la I es mayúscula. */
function dudar(lugar: { x: number; y: number }, c: Composicion, t: number, inicio: number, fin: number): EstadoPunto {
  const flotar = Math.sin((t - inicio) * 6) * c.punto * 0.06;
  const negacion = limitar((t - inicio - 0.15) / 0.35);
  const sacudida = Math.sin(negacion * Math.PI * 4) * (1 - negacion);
  return {
    x: lugar.x + sacudida * c.punto * 0.18,
    y: lugar.y + flotar,
    aplastado: 0,
    giro: sacudida * 0.35,
    duda: limitar((t - inicio) / 0.2) * (1 - limitar((t - fin + 0.1) / 0.1)),
  };
}

/** Salto en arco entre dos lugares, con una vuelta completa en el aire. */
function saltarA(desde: { x: number; y: number }, hasta: { x: number; y: number }, avance: number, altura: number): EstadoPunto {
  const p = saltar(limitar(avance));
  return {
    x: mezclar(desde.x, hasta.x, p),
    y: mezclar(desde.y, hasta.y, p) - Math.sin(Math.PI * p) * altura,
    aplastado: avance < 0.15 ? -0.25 * (1 - avance / 0.15) : 0,
    giro: p * Math.PI * 2,
    duda: 0,
  };
}

/** Aplastamiento breve justo después de caer. */
const rebote = (t: number, caida: number, fuerza: number) =>
  t < caida + 0.22 ? Math.sin(limitar((t - caida) / 0.22) * Math.PI) * fuerza : 0;

/** Decide qué hace el punto en cada momento del guion. */
function estadoPunto(c: Composicion, t: number): EstadoPunto {
  if (t < T.saltoMerino) return dudar(c.sobreJavier, c, Math.max(t, T.dudaJavier), T.dudaJavier, T.saltoMerino);
  if (t < T.dudaMerino) {
    return saltarA(c.sobreJavier, c.sobreMerino, (t - T.saltoMerino) / (T.dudaMerino - T.saltoMerino), c.tamano * 0.5);
  }
  if (t < T.saltoFinal) {
    const inicioDuda = T.dudaMerino + 0.2;
    const estado = dudar(c.sobreMerino, c, Math.max(t, inicioDuda), inicioDuda, T.saltoFinal);
    return { ...estado, aplastado: rebote(t, T.dudaMerino, 0.5) };
  }
  if (t < T.puntoFinal) {
    return saltarA(c.sobreMerino, c.final, (t - T.saltoFinal) / (T.puntoFinal - T.saltoFinal), c.tamano * 0.42);
  }
  return { ...c.final, aplastado: rebote(t, T.puntoFinal, 0.55), giro: 0, duda: 0 };
}

export function dibujarPunto(
  ctx: CanvasRenderingContext2D, c: Composicion, t: number, opacidad: number, colores: { texto: string; punto: string },
): void {
  const estado = estadoPunto(c, t);
  const ancho = c.punto * (1 + estado.aplastado * 0.4);
  const alto = c.punto * (1 - estado.aplastado * 0.35);

  // Se dibuja desde su base para que, al aplastarse, siga apoyado en el suelo.
  ctx.save();
  ctx.globalAlpha = opacidad;
  ctx.fillStyle = colores.punto;
  ctx.translate(estado.x, estado.y + c.punto / 2);
  ctx.rotate(estado.giro);
  ctx.beginPath();
  ctx.roundRect(-ancho / 2, -alto, ancho, alto, c.punto * 0.26);
  ctx.fill();
  ctx.restore();

  if (estado.duda > 0) {
    ctx.save();
    ctx.globalAlpha = estado.duda * opacidad;
    ctx.fillStyle = colores.texto;
    ctx.translate(estado.x + c.punto * 0.75, estado.y - c.punto * 0.9);
    ctx.rotate(0.18);
    ctx.font = c.fuente.replace(/[\d.]+px/, `${c.tamano * 0.3}px`);
    ctx.textAlign = 'center';
    ctx.fillText('?', 0, 0);
    ctx.restore();
  }

  // Aro que se expande cuando cae como punto final.
  const onda = limitar((t - T.puntoFinal - 0.05) / 0.5);
  if (onda > 0 && onda < 1) {
    ctx.save();
    ctx.globalAlpha = 0.6 * (1 - onda);
    ctx.strokeStyle = colores.punto;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(c.final.x, c.final.y, c.punto * (0.7 + onda * 1.6), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}
