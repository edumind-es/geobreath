# Registro de cambios

Formato libre, en español, de más reciente a más antiguo.

## Sin publicar · Escenario único y accesibilidad universal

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

## Sin publicar · Biblioteca ampliada con evidencia

- **Patrones con respaldo:** tres nuevos en la portada —coherencia 5-5,
  exhalación larga 4-6 y exhalación doble 3-6—, con nombre y descripción en
  los seis idiomas. Ninguno lleva retenciones.
- **Programas:** «Antes de dormir» (5-5, 15 min), «Exhalación doble» (3-6) y
  «Flor y vela» para pequeños (3-5, seis tandas de cuatro, 3 min).
- **`EVIDENCIA.md`:** 19 referencias con DOI, qué respalda cada patrón y
  programa, qué se sabe en infancia y qué candidatos se descartaron.
- Tres pruebas nuevas (58 en total). Sin cambio de versión: pendiente de
  revisión del autor.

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
