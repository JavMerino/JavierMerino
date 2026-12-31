// Datos personales, enlaces y textos generales. Es el único lugar donde se editan.
import type { EnlaceMenu } from '@/tipos';
import { mostrarSobreMi } from './sobreMi';

export const perfil = {
  nombre: 'Javier Merino',
  nombreCompleto: 'Carlos Javier Merino Montero',
  nombreCorto: 'Javier',
  puesto: 'Desarrollador Frontend & Backend',
  resumen: 'Bachiller en Ingeniería Informática por la Universidad Nacional de Piura.',
  correo: 'cjaviermerino13@gmail.com',
  linkedin: 'https://linkedin.com/in/javmerino13',
  github: 'https://github.com/JavMerino',
  cv: '/cv/CV_Javier_Merino_Desarrollador_Software.pdf',
  ciudad: 'Piura',
  pais: 'Perú',
  universidad: 'Universidad Nacional de Piura',
} as const;

/** Palabras gigantes del inicio: se pintan con brocha y van rotando. */
export const palabrasInicio = ['PORTAFOLIO', 'BACKEND', 'FRONTEND'];

export const datosDestacados = [
  { titulo: '+1 año', detalle: 'programando en empresas como practicante' },
  { titulo: '3 empresas', detalle: 'web, móvil y backend' },
  { titulo: 'Piura, Perú', detalle: 'disponible remoto y para reubicarme' },
];

const enlaceSobreMi: EnlaceMenu = { texto: 'Sobre mí', href: '#sobre-mi', desde: 'escritorio' };

export const enlacesMenu: EnlaceMenu[] = [
  { texto: 'Inicio', href: '#inicio', desde: 'tablet' },
  { texto: 'Proyectos', href: '#proyectos' },
  { texto: 'Trayectoria', href: '#trayectoria' },
  { texto: 'Certificaciones', textoCorto: 'Certificados', href: '#certificaciones' },
  // Solo aparece si la sección está visible (ver mostrarSobreMi en sobreMi.ts).
  ...(mostrarSobreMi ? [enlaceSobreMi] : []),
  { texto: 'Contacto', href: '#contacto' },
];
