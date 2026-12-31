// Pantalla de inicio: une partículas, nombre, punto y estallido siguiendo el guion de tiempos.ts.
import { limitar } from '../utilidades';
import { componer } from './composicion';
import { introActiva, terminarIntro } from './estado';
import { crearParticulas, dibujarEstallido, dibujarLlegada, tamanoParticula } from './particulas';
import { dibujarPunto } from './punto';
import { TIEMPOS as T } from './tiempos';

/** Lee un color o fuente definido en el CSS, para no repetir valores aquí. */
const variableCss = (nombre: string) => getComputedStyle(document.documentElement).getPropertyValue(nombre).trim();

/** Espera la fuente del título, pero nunca más de 1.8 s. */
const esperarFuente = (familia: string) =>
  Promise.race([
    document.fonts.load(`900 100px ${familia}`).catch(() => undefined),
    new Promise((listo) => setTimeout(listo, 1800)),
  ]);

export async function iniciarIntro(pantalla: HTMLElement): Promise<void> {
  const lienzo = pantalla.querySelector('canvas');
  const ctx = lienzo?.getContext('2d');
  if (!introActiva()) return;
  if (!lienzo || !ctx) return terminarIntro();

  const colores = { fondo: variableCss('--color-tinta'), texto: variableCss('--color-crema'), punto: variableCss('--color-carmesi') };
  const familia = variableCss('--fuente-titular');
  await esperarFuente(familia);

  // El lienzo usa la densidad real de la pantalla (máximo 2x) para verse nítido.
  const ancho = innerWidth;
  const alto = innerHeight;
  const densidad = Math.min(devicePixelRatio || 1, 2);
  lienzo.width = Math.round(ancho * densidad);
  lienzo.height = Math.round(alto * densidad);
  ctx.setTransform(densidad, 0, 0, densidad, 0, 0);

  const composicion = componer(ctx, ancho, alto, familia);
  const particulas = crearParticulas(composicion);
  const lado = tamanoParticula(composicion);
  let inicio = performance.now();

  /** Clic, toque o tecla: salta directo a la ruptura. */
  const saltarIntro = () => {
    if ((performance.now() - inicio) / 1000 < T.ruptura) inicio = performance.now() - T.ruptura * 1000;
  };
  pantalla.addEventListener('click', saltarIntro);
  addEventListener('keydown', saltarIntro);

  /** Nombre ya formado, con el temblor previo a romperse. */
  const dibujarNombre = (t: number, nitidez: number) => {
    const fuerza = limitar((t - T.temblor) / (T.ruptura - T.temblor)) * composicion.tamano * 0.025;
    const temblor = () => (Math.random() - 0.5) * fuerza;
    ctx.globalAlpha = nitidez;
    ctx.fillStyle = colores.texto;
    ctx.font = composicion.fuente;
    ctx.fillText(composicion.texto, composicion.inicioX + temblor(), composicion.base + temblor());
    ctx.globalAlpha = 1;
  };

  /** Dibuja un cuadro de la animación y pide el siguiente. */
  const cuadro = (ahora: number) => {
    const t = Math.max(0, (ahora - inicio) / 1000);
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = 1 - limitar((t - T.ruptura - 0.15) / 0.75);
    ctx.fillStyle = colores.fondo;
    ctx.fillRect(0, 0, ancho, alto);
    ctx.globalAlpha = 1;

    if (t < T.ruptura) {
      const nitidez = limitar((t - T.nitido) / 0.4);
      if (nitidez < 1) dibujarLlegada(ctx, particulas, t, nitidez, lado, colores);
      if (nitidez > 0) {
        dibujarNombre(t, nitidez);
        dibujarPunto(ctx, composicion, t, nitidez, colores);
      }
    } else {
      // El fondo del canvas toma el relevo del de la pantalla para poder desvanecerse.
      pantalla.style.background = 'transparent';
      dibujarEstallido(ctx, particulas, composicion, t - T.ruptura, lado, colores);
    }

    if (t < T.fin) requestAnimationFrame(cuadro);
    else {
      removeEventListener('keydown', saltarIntro);
      terminarIntro();
    }
  };
  requestAnimationFrame(cuadro);
}
