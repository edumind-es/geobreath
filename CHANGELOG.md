# Registro de cambios

Formato libre, en español, de más reciente a más antiguo.

## 2.1.3 — 2026-12-30 · Fuentes de marca, textos y créditos

- **Corrección.** Las fuentes de marca (Bricolage Grotesque, Poppins, IBM Plex
  Mono) vuelven a aplicarse: sus variables estaban en `<body>` y hacían falta
  en `<html>`.
- El estado de los interruptores de accesibilidad se traduce («Activado» /
  «Desactivado») en los seis idiomas.
- Los decimales del editor de tiempos siguen el separador del idioma («4,0 s»).
- La cuenta de ciclos tiene singular («1 ciclo»).
- Créditos indica que los clips de voz se generaron con síntesis de voz,
  mediante la API de Google.
- Sube la versión de la caché del service worker para que las instalaciones
  existentes reciban estos cambios.

## 2.1.2 — 2026-12-02 · Actualización de seguridad de Next.js

- **Seguridad.** Next.js pasa de la 16.3.3 a la 16.4.6, con los parches de sus
  dependencias internas (`sharp`, `source-map-js`) y de las herramientas de
  desarrollo y pruebas (`vitest`, `vite`, `cross-spawn`, `brace-expansion`,
  `minimatch`, `@humanfs/node`). Sin saltos de versión mayor en dependencias
  directas y sin cambios en el código de la app.
- Lo relevante para GeoBreath eran los avisos del optimizador de imágenes
  (`/_next/image`); el resto afecta a funciones que la app no usa.

## 2.1.1 — 2026-12-02 · La figura encaja en paneles de aula con navegador antiguo

- **Corrección.** En pantallas interactivas con un Chrome anterior al 108
  (visto en un panel de aula con Android 11 y Chrome 99) la figura salía
  cortada en reposo: la altura de la escena dependía solo de la unidad `dvh`,
  que ese navegador no entiende. Ahora se fija primero en `vh` y `dvh` queda
  como mejora donde existe.
- El marco de la figura se ancla a su hueco en vez de medirse con porcentajes.
- Mantenimiento: `.claude/` queda fuera de la comprobación de tipos y del lint.

## 2.1.0 — 2026-12-01 · Escenario único, accesibilidad universal y sin registro

- **La portada es la figura.** Ocupa toda la pantalla y es el único control
  para respirar: se toca (o se pulsa espacio) para empezar y para pausar.
  Mientras se respira desaparece todo lo demás.
- **En reposo** quedan una barra mínima (accesibilidad, ayuda, ajustes) y una
  etiqueta con la respiración elegida. Los controles de siempre —rutinas,
  figura, ritmo, editor, idioma, acceso— pasan a un panel «Ajustes».
- **Panel «Accesibilidad»**, agrupado por necesidad: visión (alto contraste,
  texto grande, voz), audición (aviso visual en cada cambio de fase,
  vibración, sonido), comprensión (pictogramas, cuenta de segundos) y
  movimiento (menos movimiento). Se guarda en el dispositivo y, sin nada
  guardado, respeta el contraste pedido al sistema.
- **Siempre activo:** cada fase lleva palabra, símbolo y color; toda la figura
  es un botón; el foco queda atrapado en los paneles y vuelve a su origen.
- Se retiran de la portada las fichas de estadística, la tarjeta de marca, el
  medidor de reto y el modo foco (ya no hace falta: todo es foco). Las rutinas
  rápidas cambian el ritmo pero ya no tocan los apoyos sensoriales.
- Textos nuevos en los seis idiomas. El contrato de URL del modo incrustado
  no cambia; con `embed=1` los ajustes solo se ofrecen si se pide `panel=1`.
- **«Elegir respiración»:** una sola lista para decidir qué se respira, con
  ocho respiraciones con respaldo (se suma «Flor y vela 3-5»), los diez
  programas con su duración y los patrones propios. Sustituye a las rutinas
  rápidas y a la lista de patrones del editor. Con rondas fijadas, la figura
  en reposo enseña el avance (3/24).
- **Sin registro.** Se retira la zona con cuenta EDUmind (`/app`, inicio de
  sesión, favoritos, historial y perfil en el servidor) y la dependencia
  `next-auth`. Los programas pasan a la portada, para todo el mundo y en los
  seis idiomas; se pueden pedir por URL con `programa=ID`. La app ya no
  guarda nada en el servidor ni usa cookies.
- «Ancla anti-ansiedad» usa los tiempos del patrón suspiro (2+1/6) en vez de
  1,6+1/6, para caber en la rejilla de medio segundo del editor.
- 64 pruebas (seis nuevas, de programas y de «Flor y vela»).

### Biblioteca ampliada con evidencia (incluida en la 2.1.0)

- **Patrones con respaldo:** tres nuevos en la portada —coherencia 5-5,
  exhalación larga 4-6 y exhalación doble 3-6—, con nombre y descripción en
  los seis idiomas. Ninguno lleva retenciones.
- **Programas:** «Antes de dormir» (5-5, 15 min), «Exhalación doble» (3-6) y
  «Flor y vela» para pequeños (3-5, seis tandas de cuatro, 3 min).
- **`EVIDENCIA.md`:** 19 referencias con DOI, qué respalda cada patrón y
  programa, qué se sabe en infancia y qué candidatos se descartaron.
- Tres pruebas nuevas. Las referencias de `EVIDENCIA.md` se localizaron con IA
  a partir de resúmenes y siguen pendientes de revisión del autor.

## 2.0.3 — 2026-09-26 · Corrección VCER

Objetivo: que la app cumpla lo que declara y alcance «Recomendable» en la
rúbrica VCER. Sin cambios en la lógica de respiración.

- **Datos personales:** retirada la analítica Matomo de `src/app/layout.tsx`.
  La app ya no contacta con ningún servidor al abrir la portada.
- **Coherencia:** README, FAQ («¿Es privado?» en seis idiomas) y nuevo
  `PRIVACIDAD.md` describen lo que hace, lo que guarda y con qué se comunica,
  incluida la zona con cuenta y su almacén cifrado.
- **Contenido:** «Respira LME» pasa a «GeoBreath» en el panel y en las FAQ;
  tildes en los metadatos; referencia de Balban et al. (2023) con DOI en la
  pantalla de ayuda.
- **Accesibilidad:** `--ink-3` y el bloque legal del pie suben a ≥4,5:1;
  el diálogo de ayuda recibe el foco al abrirse y lo devuelve al cerrarse;
  `<html lang>` sigue al idioma elegido.
- **Material ajeno:** `CREDITS.md` y `OFL.txt`; atribución ARASAAC en la
  ayuda; nota sobre los clips de voz; borrados `pictogram_*.png` y los SVG de
  la plantilla de Next.js sin uso.
- **Rastro y reutilización:** `CHANGELOG.md`, `DECISIONES.md`, secciones
  «Hecho con IA» y «Cómo modificarlo» en el README; `COPYRIGHT` y `AUTHORS`
  coherentes con la licencia doble.
- Versión de `package.json` alineada con la del pie (2.0.3); caché del
  service worker `geobreath-v2.0.3`.

## 2.0.0 — 2026-08-30

- Rediseño con el sistema visual «lámina» de EDUmind y pie oficial.
- Editor de tiempos con modo simple y avanzado, patrones con respaldo
  (resonancia, caja, 4-7-8, suspiro fisiológico) y patrones guardados.
- Modo aula con rondas objetivo y modo empotrado por URL.
- Zona opcional con cuenta EDUmind (programas y perfil cifrado en servidor).
- Publicación del código con licencia doble AGPL-3.0-or-later / EUPL-1.2.
