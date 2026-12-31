# Portafolio de Javier Merino

Sitio de una sola página hecho con **Astro** y **Tailwind CSS**. No usa React: las animaciones son CSS y módulos pequeños de TypeScript, así la página carga menos código.

## Cómo usarlo

Necesitas Node 22.23.4 o superior.

```bash
npm install
```

```bash
npm run dev
```

Abre `http://localhost:4321`. La intro se muestra al entrar; para saltarla mientras trabajas, abre `http://localhost:4321/#inicio`.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre el sitio y se actualiza al guardar |
| `npm run check` | Revisa los tipos |
| `npm run build` | Revisa los tipos y genera el sitio final en `dist/` |
| `npm run preview` | Muestra el sitio final antes de publicarlo |

## Cómo está organizado

```
src/
  pages/         direcciones del sitio
  plantillas/    esqueleto HTML común
  secciones/     bloques grandes de la página, en orden
  componentes/   piezas reutilizables
  datos/         textos, enlaces y listas (lo que más vas a editar)
  animaciones/   lo que se mueve con JavaScript
  utilidades/    cálculos puros, sin tocar la página
  tipos/         forma que deben tener los datos
  estilos/       colores, fuentes y reglas globales
  recursos/      imágenes que Astro optimiza
public/          archivos que se sirven tal cual
```

Cada carpeta tiene una sola responsabilidad:

- **Los datos no saben de diseño.** Para agregar un proyecto se añade un objeto en `datos/proyectos.ts` y la tarjeta aparece sola.
- **Las secciones solo ordenan componentes** y les pasan datos.
- **Los componentes reciben propiedades** y no dependen de una sección concreta.
- **Las animaciones reciben el elemento que mueven**, por lo que se pueden reutilizar en otro lugar.

## Qué muestra cada archivo

### Páginas y plantilla

| Archivo | Qué muestra o hace |
| --- | --- |
| `pages/index.astro` | La página principal: pone las secciones en orden |
| `pages/404.astro` | "Aquí no hay nada", cuando la dirección no existe |
| `pages/robots.txt.ts` | Le indica a los buscadores que pueden leer el sitio |
| `plantillas/PlantillaBase.astro` | No se ve: `<head>`, SEO, fuentes y `<body>` |

### Secciones, de arriba hacia abajo

| Archivo | Qué muestra | Animación |
| --- | --- | --- |
| `PantallaInicio.astro` | La intro con tu nombre | Las partículas forman "JAVIER MERINO", el punto rojo prueba cada I, termina como punto final y todo estalla |
| `Inicio.astro` | Palabra gigante, nombre, retrato y datos | Letras pintadas con brocha y retrato que pasa de boceto a color |
| `CintaTecnologias.astro` | Franja de logos | Se desliza sin parar |
| `Proyectos.astro` | Yapas, Campus UNP e Inventario | El fondo rojo se pinta a brochazos y las tarjetas se enderezan al pasar el mouse |
| `Herramientas.astro` | "De la idea. Al código.", filtros y tecnologías | La rueda gira, los logos orbitan y el número cambia con el filtro |
| `Trayectoria.astro` | Experiencia y mapa de América | Al tocar una experiencia se abre y el mapa viaja a su ciudad |
| `Certificaciones.astro` | Carrusel de certificados | Gira siempre, también con el mouse encima |
| `SobreMi.astro` | Tu historia, qué buscas, seis tarjetas con datos y tus pasatiempos. Oculta por ahora | Ninguna |
| `Contacto.astro` | "Construyamos algo útil juntos.", enlaces y CV | Un círculo rojo crece desde abajo y pinta la sección |

### Componentes

| Archivo | Qué muestra |
| --- | --- |
| `base/Antetitulo.astro` | Texto pequeño con línea: "01 / Proyectos destacados" |
| `base/TituloSeccion.astro` | Título grande con el punto rojo |
| `base/Boton.astro` | Botón rojo o con borde |
| `base/Icono.astro` | Iconos de línea, por nombre |
| `base/CatalogoLogos.astro` | Oculto: guarda una vez cada logo |
| `base/LogoTecnologia.astro` | Un logo del catálogo |
| `base/ListaTecnologias.astro` | Etiquetas con logo y nombre |
| `base/RetratoPolaroid.astro` | Tu foto tipo polaroid, que se colorea |
| `base/EtiquetaBorrador.astro` | Aviso "Borrador", solo visible con `npm run dev` |
| `navegacion/BarraNavegacion.astro` | Menú flotante: arriba en escritorio y abajo en celular; se esconde al bajar y vuelve al subir |
| `navegacion/PieDePagina.astro` | Correo, ciudad, enlaces y nombre gigante |
| `inicio/PalabrasPincel.astro` | PORTAFOLIO, BACKEND y FRONTEND pintándose |
| `proyectos/TarjetaProyecto.astro` | Una tarjeta de proyecto |
| `proyectos/CapturaProyecto.astro` | Imagen del proyecto; con dos o más, se alternan |
| `proyectos/FondoBrocha.astro` | Los brochazos rojos del fondo |
| `herramientas/RuedaFiltros.astro` | Áreas para filtrar: rueda en escritorio y fila horizontal en celular |
| `herramientas/CirculoTecnologias.astro` | Logos alrededor del número |
| `herramientas/OrbitaHabilidades.astro` | Habilidades del filtro "Skills", girando alrededor del número |
| `trayectoria/ElementoExperiencia.astro` | Una experiencia que se abre y se cierra |
| `trayectoria/MapaAmerica.astro` | Mapa, pines y ciudades (oculto en celular) |
| `trayectoria/FotoEmpresa.astro` | Foto del lugar, sobre el mapa |
| `certificaciones/CarruselCurvo.astro` | El carrusel |
| `certificaciones/TarjetaCertificacion.astro` | Un certificado |
| `contacto/ContenidoContacto.astro` | Título grande, texto y enlaces de Contacto |
| `seo/MetaDatos.astro` | No se ve: título, descripción y vista previa al compartir |
| `seo/DatosEstructurados.astro` | No se ve: le explica a Google quién eres |

### Datos

| Archivo | Qué se edita ahí |
| --- | --- |
| `perfil.ts` | Nombre, correo, redes, CV, menú y palabras gigantes |
| `proyectos.ts` | Proyectos: textos, tecnologías, imágenes y enlaces |
| `experiencias.ts` | Trabajos y estudios |
| `certificaciones.ts` | Certificados y logros académicos |
| `habilidades.ts` | Lo que muestra el filtro "Skills" |
| `sobreMi.ts` | Historia, qué buscas, datos y pasatiempos |
| `tecnologias.ts` | Tecnologías y filtros |
| `mapa.ts` | Pines, ciudades y zooms del mapa |
| `seo.ts` | Título y descripción para Google |
| `logos.json` | Dibujos de los logos |

### Animaciones

| Archivo | Qué mueve |
| --- | --- |
| `intro/iniciarIntro.ts` | Dirige la intro de principio a fin |
| `intro/tiempos.ts` | Segundo en que ocurre cada paso |
| `intro/composicion.ts` | Mide la pantalla y ubica el nombre |
| `intro/particulas.ts` | Partículas que llegan y estallan |
| `intro/punto.ts` | El punto rojo que salta y duda |
| `intro/curvas.ts` | Cómo acelera y frena cada movimiento |
| `intro/estado.ts` | Avisa cuando la intro terminó |
| `palabrasPincel.ts` | Cambia la palabra gigante |
| `filtroHerramientas.ts` | Gira la rueda y resalta tecnologías |
| `filaInfinita.ts` | Repite sin fin la fila de filtros en celular |
| `trayectoria.ts` | Abre la experiencia que tocas y mueve el mapa |
| `mapaAmerica.ts` | Carga el mapa y hace el zoom |
| `menuFlotante.ts` | Esconde el menú al bajar y lo muestra al subir |
| `circuloContacto.ts` | Hace crecer el círculo rojo |
| `alternarImagenes.ts` | Alterna las imágenes de una tarjeta, como en Yapas |
| `utilidades.ts` | Funciones que comparten las demás |

### Utilidades

| Archivo | Qué calcula |
| --- | --- |
| `letrasPincel.ts` | Posición, estirado y curva de las letras, y recorrido de la brocha |
| `circuloHerramientas.ts` | Lugar de cada logo alrededor del círculo |
| `orbitaHabilidades.ts` | Óvalo que recorren las habilidades |
| `ruedaFiltros.ts` | Posición de cada filtro en la rueda |
| `carruselCurvo.ts` | Giro del carrusel según la cantidad de tarjetas |

## Cambios frecuentes

**Agregar una captura a un proyecto.** Guarda la imagen en `src/recursos/imagenes/` y en `datos/proyectos.ts`:

```ts
import capturaCampus from '@/recursos/imagenes/campus-unp.jpg';
// dentro del proyecto:
imagenes: [{ archivo: capturaCampus, alt: 'Pantalla de eventos de Campus UNP' }],
```

Si pones dos o más, se alternan solas.

**Mostrar u ocultar "Sobre mí".** Cambia `mostrarSobreMi` en `datos/sobreMi.ts`: con `true` vuelven la sección y su enlace del menú. Los pasatiempos se escriben en ese mismo archivo.

Las fotos de `experiencias.ts` (`foto.archivo`) y los certificados (`imagen`) se importan igual, pero reciben la imagen directamente.

**Agregar un certificado:**

```ts
{ nombre: 'Nombre', entidad: 'Quién lo emite', anio: '2026', imagen: miCertificado, credencial: 'https://...' },
```

**Agregar una palabra gigante.** Escríbela en `palabrasInicio` (`perfil.ts`). Si usa una letra nueva, añade su ancho en `letrasPincel.ts`.

**Cambiar un color.** Edita su valor en `src/estilos/global.css`. Si cambias el crema, cambia también `colorTema` en `seo.ts`.

## SEO y accesibilidad

- Título, descripción, URL canónica, Open Graph, datos estructurados, `sitemap-index.xml` y `robots.txt`.
- Imágenes en WebP y fuentes servidas desde el propio sitio.
- Si la persona pidió menos movimiento en su sistema, no hay intro ni animaciones.
- Sin JavaScript, el contenido se sigue leyendo completo.

## Antes de publicar

- [ ] Si vuelves a mostrar "Sobre mí", escribir tus pasatiempos en `datos/sobreMi.ts`
- [ ] Capturas de Campus UNP e Inventario
- [ ] Enlace al repositorio de cada proyecto (ahora "Código" abre tu perfil de GitHub)
- [ ] Copiar `.env.example` como `.env` y poner tu dominio en `SITIO_URL`
- [ ] Revisar el CV de `public/cv/`: incluye tu teléfono y cualquiera podrá descargarlo
