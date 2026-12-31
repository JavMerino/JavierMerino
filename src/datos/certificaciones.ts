// Certificados y logros académicos. El carrusel se ajusta a la cantidad.
import type { Certificacion } from '@/tipos';
import flutterDay from '@/recursos/imagenes/certificados/flutter-day.jpg';
import laboratorio from '@/recursos/imagenes/certificados/laboratorio-emprendimientos.jpg';
import oracleSql from '@/recursos/imagenes/certificados/oracle-sql.jpg';
import python from '@/recursos/imagenes/certificados/python.jpg';
import logoUnp from '@/recursos/imagenes/empresas/unp-logo.png';

export const certificaciones: Certificacion[] = [
  // El diploma lleva foto y números de registro, por eso se muestra el escudo de la universidad.
  { nombre: 'Bachiller en Ingeniería Informática', entidad: 'Universidad Nacional de Piura', anio: '2026', imagen: logoUnp, tipoImagen: 'logo' },
  { nombre: 'Egresado en el tercio superior', entidad: 'Universidad Nacional de Piura', anio: '2026', imagen: logoUnp, tipoImagen: 'logo' },
  {
    nombre: 'Curso completo de Oracle SQL',
    entidad: 'Udemy, 14 horas',
    anio: '2026',
    imagen: oracleSql,
    credencial: 'https://ude.my/UC-cb55cf00-0156-40e6-a3b8-35ae484a3376',
  },
  { nombre: 'Laboratorio de Emprendimientos, final local', entidad: 'UNP y Red EQUIPU de la PUCP', anio: '2025', imagen: laboratorio },
  { nombre: 'Flutter Day Piura', entidad: 'Comunidad Flutter Piura, participación', anio: '2025', imagen: flutterDay },
  { nombre: 'Curso profesional de Python', entidad: 'Código Facilito', anio: '2024', imagen: python },
];
