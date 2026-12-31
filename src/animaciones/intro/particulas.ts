// Partículas de la intro: vuelan desde los bordes, forman el nombre y al final estallan.
import { limitar } from '../utilidades';
import type { Composicion } from './composicion';
import { frenar, mezclar } from './curvas';

interface Particula {
  origenX: number;
  origenY: number;
  destinoX: number;
  destinoY: number;
  retraso: number;
  vaiven: number;
  velocidadX: number;
  velocidadY: number;
  giro: number;
  /** true si pertenece al punto rojo. */
  esPunto: boolean;
}

const PARTICULAS_PUNTO = 70;
const azar = (minimo: number, maximo: number) => minimo + Math.random() * (maximo - minimo);

/** Separación entre partículas: más chica en pantallas pequeñas. */
export const tamanoParticula = (c: Composicion): number => Math.max(2, Math.round(c.tamano / 46));

function crearParticula(c: Composicion, x: number, y: number, retraso: number, esPunto: boolean): Particula {
  const angulo = azar(0, Math.PI * 2);
  const distancia = azar(0.36, 0.78) * Math.max(c.ancho, c.alto);
  const estallido = azar(0, Math.PI * 2);
  const fuerza = azar(0.4, 1.6);
  return {
    origenX: c.ancho / 2 + Math.cos(angulo) * distancia,
    origenY: c.centroY + Math.sin(angulo) * distancia * 0.7,
    destinoX: x,
    destinoY: y,
    retraso,
    vaiven: azar(-1, 1),
    velocidadX: Math.cos(estallido) * fuerza + ((x - c.ancho / 2) / c.ancho) * 1.4,
    velocidadY: Math.sin(estallido) * fuerza - 0.3 + (y - c.centroY) / c.alto,
    giro: azar(0, 6),
    esPunto,
  };
}

/** Escribe el nombre en un lienzo oculto y crea una partícula por cada zona con tinta. */
export function crearParticulas(c: Composicion): Particula[] {
  const oculto = document.createElement('canvas');
  oculto.width = Math.ceil(c.ancho);
  oculto.height = Math.ceil(c.alto);
  const ctx = oculto.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  ctx.font = c.fuente;
  ctx.fillText(c.texto, c.inicioX, c.base);
  const { data } = ctx.getImageData(0, 0, oculto.width, oculto.height);

  const paso = tamanoParticula(c);
  const particulas: Particula[] = [];
  for (let y = 0; y < oculto.height; y += paso) {
    for (let x = 0; x < oculto.width; x += paso) {
      const opacidad = data[(y * oculto.width + x) * 4 + 3] ?? 0;
      if (opacidad > 128) particulas.push(crearParticula(c, x, y, azar(0, 0.45) + (x / c.ancho) * 0.35, false));
    }
  }
  for (let i = 0; i < PARTICULAS_PUNTO; i++) {
    const x = c.sobreJavier.x + azar(-0.5, 0.5) * c.punto;
    const y = c.sobreJavier.y + azar(-0.5, 0.5) * c.punto;
    particulas.push(crearParticula(c, x, y, azar(0.5, 0.9), true));
  }
  return particulas;
}

/** Dibuja las partículas llegando a su lugar. "nitidez" (0 a 1) las desvanece al aparecer el texto. */
export function dibujarLlegada(
  ctx: CanvasRenderingContext2D, particulas: Particula[], tiempo: number, nitidez: number, tamano: number,
  colores: { texto: string; punto: string },
): void {
  for (const p of particulas) {
    if (p.esPunto && nitidez > 0) continue;
    const avance = limitar((tiempo - 0.15 - p.retraso) / 1.45);
    const suave = frenar(avance);
    const lado = tamano * (0.55 + 0.45 * suave);
    const x = mezclar(p.origenX, p.destinoX, suave) + Math.sin(avance * Math.PI) * p.vaiven * 40;
    const y = mezclar(p.origenY, p.destinoY, suave);
    ctx.globalAlpha = (0.15 + 0.85 * suave) * (p.esPunto ? 1 : 1 - nitidez);
    ctx.fillStyle = p.esPunto ? colores.punto : colores.texto;
    ctx.fillRect(x - lado / 2, y - lado / 2, lado, lado);
  }
  ctx.globalAlpha = 1;
}

/** Dibuja el estallido: cada pedazo sale disparado, gira y cae mientras se desvanece. */
export function dibujarEstallido(
  ctx: CanvasRenderingContext2D, particulas: Particula[], c: Composicion, segundos: number, tamano: number,
  colores: { texto: string; punto: string },
): void {
  const avance = limitar(segundos / 1.1);
  const empuje = avance * avance * 0.7 + avance * 0.3;
  const alcance = Math.max(c.ancho, c.alto) * 0.55;
  const destello = 1 - limitar(segundos / 0.12);
  const caida = segundos * segundos * 120;
  const lado = tamano * (1.15 - empuje * 0.6);

  ctx.globalAlpha = (1 - limitar(segundos)) * (0.5 + 0.5 * destello);
  for (const p of particulas) {
    // El punto rojo ya no está sobre la I: estalla desde su lugar final.
    const x = p.esPunto ? p.destinoX + c.final.x - c.sobreJavier.x : p.destinoX;
    const y = p.esPunto ? p.destinoY + c.final.y - c.sobreJavier.y : p.destinoY;
    ctx.save();
    ctx.translate(x + p.velocidadX * alcance * empuje, y + p.velocidadY * alcance * empuje + caida);
    ctx.rotate(p.giro * empuje);
    ctx.fillStyle = p.esPunto ? colores.punto : colores.texto;
    ctx.fillRect(-lado / 2, -lado / 2, lado, lado);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
