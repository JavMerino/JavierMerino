// Tecnologías del círculo de herramientas y de la cinta. Los dibujos viven en logos.json.
import type { FiltroHerramientas, IdLogo, Tecnologia } from '@/tipos';

/** El orden es el orden en que aparecen alrededor del círculo. */
export const tecnologias: Tecnologia[] = [
  { id: 'html', nombre: 'HTML', area: 'frontend' },
  { id: 'css', nombre: 'CSS', area: 'frontend' },
  { id: 'javascript', nombre: 'JavaScript', area: 'frontend' },
  { id: 'typescript', nombre: 'TypeScript', area: 'frontend' },
  { id: 'react', nombre: 'React', area: 'frontend' },
  { id: 'next-js', nombre: 'Next.js', area: 'frontend' },
  { id: 'angular', nombre: 'Angular', area: 'frontend' },
  { id: 'tailwind-css', nombre: 'Tailwind CSS', area: 'frontend' },
  { id: 'java', nombre: 'Java', area: 'backend' },
  { id: 'spring-boot', nombre: 'Spring Boot', area: 'backend' },
  { id: 'node-js', nombre: 'Node.js', area: 'backend' },
  { id: 'express', nombre: 'Express', area: 'backend' },
  { id: 'dotnet', nombre: '.NET', area: 'backend' },
  { id: 'csharp', nombre: 'C#', area: 'backend' },
  { id: 'flutter', nombre: 'Flutter', area: 'movil' },
  { id: 'dart', nombre: 'Dart', area: 'movil' },
  { id: 'sql', nombre: 'SQL', area: 'datos' },
  { id: 'postgresql', nombre: 'PostgreSQL', area: 'datos' },
  { id: 'mysql', nombre: 'MySQL', area: 'datos' },
  { id: 'sql-server', nombre: 'SQL Server', area: 'datos' },
  { id: 'supabase', nombre: 'Supabase', area: 'datos' },
  { id: 'docker', nombre: 'Docker', area: 'herramientas' },
  { id: 'git', nombre: 'Git', area: 'herramientas' },
  { id: 'postman', nombre: 'Postman', area: 'herramientas' },
  { id: 'netlify', nombre: 'Netlify', area: 'herramientas' },
  { id: 'cloudflare', nombre: 'Cloudflare', area: 'herramientas' },
];

/** Tecnologías que solo salen como etiqueta en un proyecto o experiencia. */
const nombresExtra: Partial<Record<IdLogo, string>> = {
  bootstrap: 'Bootstrap',
  'sap-hana': 'SAP HANA',
  'spring-security': 'Spring Security',
  jwt: 'JWT',
  'dotnet-maui': '.NET MAUI',
  'google-cloud-storage': 'Google Cloud Storage',
};

const nombres = new Map<IdLogo, string>([
  ...tecnologias.map(({ id, nombre }) => [id, nombre] as const),
  ...(Object.entries(nombresExtra) as [IdLogo, string][]),
]);

/** Devuelve el nombre visible de una tecnología a partir de su id. */
export const nombreTecnologia = (id: IdLogo): string => nombres.get(id) ?? id;

/** Tecnologías de la cinta en movimiento, en orden. */
export const tecnologiasCinta: IdLogo[] = [
  'java', 'spring-boot', 'typescript', 'node-js', 'react', 'next-js', 'flutter',
  'postgresql', 'docker', 'git', 'angular', 'mysql', 'supabase', 'postman',
];

export const filtrosHerramientas: FiltroHerramientas[] = [
  { id: 'todo', nombre: 'Todo', descripcion: 'herramientas, de la idea al deploy' },
  { id: 'frontend', nombre: 'Frontend', descripcion: 'para frontend' },
  { id: 'backend', nombre: 'Backend', descripcion: 'para backend' },
  { id: 'movil', nombre: 'Móvil', descripcion: 'para móvil' },
  { id: 'datos', nombre: 'Bases de datos', descripcion: 'bases de datos' },
  { id: 'herramientas', nombre: 'Herramientas', descripcion: 'para probar y desplegar' },
  { id: 'skills', nombre: 'Skills', descripcion: 'habilidades y prácticas' },
];
