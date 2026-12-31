// Mide el nombre y calcula dónde va cada elemento de la intro según el tamaño de la pantalla.

export interface Composicion {
  ancho: number;
  alto: number;
  centroY: number;
  texto: string;
  fuente: string;
  tamano: number;
  /** Esquina inicial del texto y línea sobre la que se apoya. */
  inicioX: number;
  base: number;
  /** Lado del punto rojo. */
  punto: number;
  /** Los tres lugares que prueba el punto. */
  sobreJavier: { x: number; y: number };
  sobreMerino: { x: number; y: number };
  final: { x: number; y: number };
}

const TEXTO = 'JAVIER MERINO';

export function componer(ctx: CanvasRenderingContext2D, ancho: number, alto: number, familia: string): Composicion {
  const altoUtil = Math.min(alto, 900);
  const crearFuente = (tamano: number) => `900 ${tamano}px ${familia}`;

  // Tamaño más grande que cabe en el 84 % del ancho o el 34 % del alto.
  ctx.font = crearFuente(200);
  const anchoPrueba = ctx.measureText(TEXTO).width;
  const tamano = Math.min((200 * ancho * 0.84) / (anchoPrueba + 48), altoUtil * 0.34);
  const fuente = crearFuente(tamano);
  ctx.font = fuente;

  const medir = (texto: string) => ctx.measureText(texto).width;
  const anchoTexto = medir(TEXTO);
  const punto = tamano * 0.19;
  const separacion = tamano * 0.03;
  const inicioX = (ancho - (anchoTexto + separacion + punto)) / 2;
  const alturaLetra = ctx.measureText('I').actualBoundingBoxAscent || tamano * 0.72;
  const centroY = alto / 2;
  const base = centroY + alturaLetra / 2;

  /** Centro de la I que sigue al texto indicado. */
  const centroI = (antes: string) => inicioX + medir(antes) + medir('I') / 2;
  const arriba = base - alturaLetra - tamano * 0.07 - punto / 2;

  return {
    ancho, alto, centroY, texto: TEXTO, fuente, tamano, inicioX, base, punto,
    sobreJavier: { x: centroI('JAV'), y: arriba },
    sobreMerino: { x: centroI('JAVIER MER'), y: arriba },
    final: { x: inicioX + anchoTexto + separacion + punto / 2, y: base - punto / 2 },
  };
}
