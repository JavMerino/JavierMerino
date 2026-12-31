// Contratos de datos del portafolio. Las secciones dependen de estos tipos, no de textos sueltos.
import type { ImageMetadata } from 'astro';
import type logos from '@/datos/logos.json';

/** Identificador de un logo existente en src/datos/logos.json. */
export type IdLogo = keyof typeof logos;

export type AreaTecnologia = 'frontend' | 'backend' | 'movil' | 'datos' | 'herramientas';

export interface Tecnologia {
  id: IdLogo;
  nombre: string;
  area: AreaTecnologia;
}

export interface FiltroHerramientas {
  /** "skills" cambia los logos por las habilidades. */
  id: AreaTecnologia | 'todo' | 'skills';
  nombre: string;
  /** Texto que acompaña al número del centro del círculo. */
  descripcion: string;
}

/** Imagen con su texto alternativo. */
export interface Captura {
  archivo: ImageMetadata;
  alt: string;
}

export interface Proyecto {
  nombre: string;
  ruta: string;
  estado: string;
  descripcion: string;
  tecnologias: IdLogo[];
  /** Con dos o más, se alternan solas en la tarjeta. */
  imagenes?: Captura[];
  /** Texto del recuadro mientras no haya captura. */
  textoSinImagen: string;
  demo?: string;
  /** Enlace del botón GitHub. */
  codigo?: string;
}

/** Nombre de cada encuadre (zoom) del mapa. */
export type IdEncuadre = 'america' | 'peru' | 'mexico' | 'piura' | 'castilla' | 'jalisco';
export type IdPin = 'piura' | 'unp' | 'guadalajara';

export interface Experiencia {
  fechas: string;
  puesto: string;
  lugar: string;
  logros: string[];
  tecnologias: IdLogo[];
  /** Con foto y logo, el logo va en la esquina. Solo con logo, se muestra el logo. */
  foto: { archivo?: ImageMetadata; logo?: ImageMetadata; empresa: string; pie: string };
  mapa: { pais: 'peru' | 'mexico'; encuadre: IdEncuadre; pin: IdPin; ruta: string };
}

export interface Certificacion {
  nombre: string;
  entidad: string;
  anio: string;
  imagen?: ImageMetadata;
  /** "logo" muestra la imagen entera con aire alrededor. */
  tipoImagen?: 'documento' | 'logo';
  /** Enlace para verificar la credencial. Sin él no se muestra el botón. */
  credencial?: string;
}

export interface Enlace {
  texto: string;
  href: string;
}

export interface EnlaceMenu extends Enlace {
  /** Texto más corto para celular. */
  textoCorto?: string;
  /** Tamaño de pantalla desde el que se muestra. Sin él, siempre se ve. */
  desde?: 'tablet' | 'escritorio';
}
