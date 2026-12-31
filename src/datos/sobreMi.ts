// Textos de la sección "Sobre mí".

/** Interruptor de la sección. En false no sale en la página ni en el menú; con true vuelve tal como estaba. */
export const mostrarSobreMi: boolean = false;

export const historia = [
  'Soy de Piura, Perú. Estudié Ingeniería Informática en la Universidad Nacional de Piura, egresé en el tercio superior y obtuve el grado de Bachiller en 2026.',
  'Llevo más de un año programando en empresas como practicante. Empecé en desarrollo móvil con .NET MAUI en Mabtics, pasé a full stack con Java y React en Smarttie, de forma remota para un equipo en México, y en Álvarez Bohl apoyé la reestructuración de un proyecto backend en Node.js y la construcción de interfaces con Next.js.',
];

export const loQueBusco =
  'Un equipo donde pueda aportar en frontend y/o backend, seguir creciendo en arquitectura de software, cloud y DevOps, y trabajar en remoto o reubicarme.';

export const datosPersonales = [
  { titulo: 'Base', valor: 'Piura, Perú', detalle: 'Disponible en remoto y reubicación' },
  { titulo: 'Formación', valor: 'Bachiller en Ing. Informática', detalle: 'Universidad Nacional de Piura, 2026' },
  { titulo: 'Experiencia', valor: '+1 año como practicante', detalle: 'Álvarez Bohl, Smarttie y Mabtics' },
  { titulo: 'Enfoque', valor: 'Frontend y backend', detalle: 'Java, Spring Boot, React y Flutter' },
  { titulo: 'Idiomas', valor: 'Español e inglés intermedio', detalle: 'Inglés B1/B2, con constancias' },
  { titulo: 'Forma de trabajo', valor: 'Scrum, Git y Clean Code', detalle: 'Código claro y en capas' },
];

/** Escribe aquí tus pasatiempos: { nombre: '...', detalle: '...' }. Mientras esté vacía, el sitio publicado no muestra el bloque. */
export const pasatiempos: { nombre: string; detalle: string }[] = [];
