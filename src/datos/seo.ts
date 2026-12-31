// Textos que leen Google y las redes al compartir el enlace.
import { perfil } from './perfil';

export const seo = {
  titulo: `${perfil.nombre} | ${perfil.puesto} en Piura, Perú`,
  descripcion:
    'Portafolio de Javier Merino, desarrollador frontend y backend en Piura, Perú. APIs con Java y Spring Boot, interfaces con React y Next.js y apps en Flutter.',
  idioma: 'es-PE',
  colorTema: '#F2EDE3',
  imagenSocial: { ruta: '/imagen-social.png', ancho: 1200, alto: 630, alt: `${perfil.nombre}, ${perfil.puesto}` },
};
