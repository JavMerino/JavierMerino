// Proyectos destacados. Para sumar uno, agrega un objeto: su tarjeta se crea sola.
// "codigo" es el enlace del botón GitHub: mientras falte el del repositorio, lleva al perfil.
import type { Proyecto } from '@/tipos';
import marcaYapas from '@/recursos/imagenes/yapas-marca.png';
import capturaYapas from '@/recursos/imagenes/yapas-panel.jpg';
import { perfil } from './perfil';

export const proyectos: Proyecto[] = [
  {
    nombre: 'Yapas',
    ruta: 'proyecto-personal/',
    estado: 'En desarrollo',
    descripcion:
      'Fidelización para negocios locales: el cliente junta visitas o monto con un solo QR y canjea su yapa.',
    tecnologias: ['react', 'typescript', 'java', 'spring-boot', 'postgresql', 'cloudflare'],
    imagenes: [
      { archivo: marcaYapas, alt: 'Marca de Yapas con la frase "Los fieles tienen su yapa"' },
      { archivo: capturaYapas, alt: 'Panel de negocio de Yapas con registros y campañas activas' },
    ],
    textoSinImagen: 'Captura de Yapas',
    demo: 'https://yapas-frontend.javiermerino111144444.workers.dev/',
    codigo: perfil.github,
  },
  {
    nombre: 'Campus UNP',
    ruta: 'app-movil/',
    estado: 'Proyecto universitario',
    descripcion: 'App de la universidad con noticias, mapa interactivo con eventos en tiempo real e inscripción con QR.',
    tecnologias: ['flutter', 'supabase', 'dart'],
    // Para poner la captura: impórtala arriba y agrega imagenes: [{ archivo, alt }].
    textoSinImagen: 'Captura de la app Campus UNP',
    codigo: `${perfil.github}/Campus-App`,
  },
  {
    nombre: 'Inventario',
    ruta: 'full-stack/',
    estado: 'Proyecto académico',
    descripcion: 'Sistema web para gestionar productos, stock y movimientos de inventario.',
    tecnologias: ['spring-boot', 'angular', 'mysql', 'bootstrap'],
    textoSinImagen: 'Captura del sistema de inventario',
    // Cuando subas el código a ese repositorio (hoy está vacío), usa `${perfil.github}/Ges-Inventario-Fs`.
    codigo: perfil.github,
  },
];
