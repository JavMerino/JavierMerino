// Trayectoria laboral y académica: qué logró Javier en cada lugar. "mapa" indica a dónde viaja el mapa.
import type { Experiencia } from '@/tipos';
import fotoAlvarezBohl from '@/recursos/imagenes/empresas/alvarez-bohl.jpg';
import logoAlvarezBohl from '@/recursos/imagenes/empresas/alvarez-bohl-logo.png';
import logoMabtics from '@/recursos/imagenes/empresas/mabtics-logo.png';
import logoSmarttie from '@/recursos/imagenes/empresas/smarttie-logo.png';
import fotoUnp from '@/recursos/imagenes/empresas/unp.jpg';
import logoUnp from '@/recursos/imagenes/empresas/unp-logo.png';

export const experiencias: Experiencia[] = [
  {
    fechas: 'Oct 2026 – hoy',
    puesto: 'Practicante de desarrollo de software',
    lugar: 'Distribuidora Comercial Álvarez Bohl, Piura',
    logros: [
      'Logré APIs un 30% más rápidas al apoyar la reestructuración del backend hacia un monolito modular.',
      'Integré en los reportes información de SAP HANA que estaba en distintos servidores.',
      'Ayudé a crear desde cero el frontend de reportes, con filtros y exportación a Excel.',
    ],
    tecnologias: ['node-js', 'express', 'next-js', 'typescript', 'sap-hana', 'postgresql'],
    foto: { archivo: fotoAlvarezBohl, logo: logoAlvarezBohl, empresa: 'Álvarez Bohl', pie: 'Piura, Perú' },
    mapa: { pais: 'peru', encuadre: 'piura', pin: 'piura', ruta: 'América / Perú / Piura' },
  },
  {
    fechas: 'Sep 2025 – Mar 2026',
    puesto: 'Practicante full stack',
    lugar: 'Smarttie Digital Labs, remoto desde México',
    logros: [
      'Entregué secciones de la página pública de ItsOnMe, adaptadas a celular y escritorio.',
      'Contribuí a proteger el acceso a la plataforma con Spring Security y JWT.',
      'Dejé plantillas de correo reutilizables, con encabezado y pie comunes.',
    ],
    tecnologias: ['react', 'tailwind-css', 'java', 'spring-boot', 'spring-security', 'jwt'],
    foto: { logo: logoSmarttie, empresa: 'Smarttie Digital Labs', pie: 'Guadalajara, México' },
    mapa: { pais: 'mexico', encuadre: 'jalisco', pin: 'guadalajara', ruta: 'América / México / Jalisco' },
  },
  {
    fechas: 'Feb 2024 – Jun 2025',
    puesto: 'Practicante de desarrollo móvil',
    lugar: 'Mabtics Solution',
    logros: [
      'Reuní a clientes, transportistas y administradores en una sola app de pedidos de transporte.',
      'Automaticé el cálculo de viajes según la carga de cada pedido.',
      'Logré que los viajes queden con evidencia: fotos desde el celular guardadas en la nube.',
    ],
    tecnologias: ['dotnet-maui', 'csharp', 'sql-server', 'google-cloud-storage'],
    foto: { logo: logoMabtics, empresa: 'Mabtics Solution', pie: 'Piura, Perú' },
    mapa: { pais: 'peru', encuadre: 'piura', pin: 'piura', ruta: 'América / Perú / Piura' },
  },
  {
    fechas: '2021 – 2025',
    puesto: 'Bachiller en Ingeniería Informática',
    lugar: 'Universidad Nacional de Piura',
    logros: [
      'Egresé en el tercio superior.',
      'Llegué a la final local del Laboratorio de Emprendimientos, de la UNP y la Red EQUIPU de la PUCP.',
      'Desarrollé Campus UNP, la app con mapa interactivo, eventos en tiempo real e inscripción por QR.',
    ],
    tecnologias: ['flutter', 'dart', 'supabase'],
    foto: { archivo: fotoUnp, logo: logoUnp, empresa: 'Universidad Nacional de Piura', pie: 'Castilla, Piura' },
    mapa: { pais: 'peru', encuadre: 'castilla', pin: 'unp', ruta: 'América / Perú / Piura / Castilla' },
  },
];
