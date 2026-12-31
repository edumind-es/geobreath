# GeoBreath

[![GeoBreath. Toca la pantalla. Respira toda la clase.](docs/capturas/portada.jpg)](https://breath.edumind.es)

Una figura grande que marca cuándo inspirar, aguantar y exhalar, para respirar juntos al entrar en clase o después de Educación Física.
Se abre en el navegador, también en la pantalla del aula. No pide cuenta ni tiene anuncios.

**[Abrir GeoBreath](https://breath.edumind.es)** · [Tus datos](PRIVACIDAD.md) · [Escribir a Luis](mailto:contacto@edumind.es)

## Respirar con la figura

![Un punto recorre un cuadrado mientras el centro dice Inspira, Aguanta y Exhala](docs/capturas/respirar.gif)

Tocas la figura para empezar y la tocas otra vez para parar. El punto avanza y el centro dice qué hacer.
En la imagen el tiempo va al doble de velocidad.

## Así es por dentro

| | |
|---|---|
| [![Hexágono en la fase de exhalar](docs/capturas/exhala6.png)](docs/capturas/exhala6.png)<br>**La figura**<br>De dos a seis lados. Cada fase tiene palabra, símbolo y color. | [![Lista de programas con su duración](docs/capturas/programas.png)](docs/capturas/programas.png)<br>**Programas**<br>Diez, con su duración. Se detienen solos al terminar. |
| [![Flor y vela, con dibujo y cuenta de segundos](docs/capturas/pictos.png)](docs/capturas/pictos.png)<br>**Para los más pequeños**<br>“Flor y vela”, con un dibujo que ayuda en cada fase. | [![Editor con los segundos de cada fase](docs/capturas/editor.png)](docs/capturas/editor.png)<br>**Tu propio ritmo**<br>Cambias los segundos y lo guardas con un nombre. |
| [![Panel de ayudas de visión, audición y comprensión](docs/capturas/accesibilidad.png)](docs/capturas/accesibilidad.png)<br>**Accesibilidad**<br>Voz, vibración, aviso visual, dibujos y texto grande. | [![Figura amarilla sobre fondo negro](docs/capturas/contraste.png)](docs/capturas/contraste.png)<br>**Alto contraste**<br>Fondo negro y trazos gruesos. |

Los datos de las capturas son inventados.

## Qué más hace

- **Avisa si aguantas demasiado.** Al crear un ritmo propio, advierte cuando el tiempo sin respirar es largo.
- **Reduce el movimiento** para quien se marea o se distrae.
- **Habla seis idiomas**: castellano, gallego, catalán, euskera, inglés y chino.
- **Funciona sin conexión** después de abrirla una vez.
- **Se puede incrustar** en otra página o en una pizarra digital.

## Antes de usarla con alumnado

GeoBreath es un recurso de aula. No trata ni diagnostica nada, y no a todo el mundo le sienta igual. La respiración ha de ser lenta y suave, sin llenar los pulmones al máximo. Si alguien se marea o se agobia, que pare y respire normal.

Qué dicen los estudios de cada ritmo, y qué no dicen, está en [Evidencia](EVIDENCIA.md). Casi todos se hicieron con personas adultas. Esa revisión se hizo con ayuda de IA a partir de resúmenes, y el autor aún no la ha terminado de comprobar.

## Dónde están los datos

En tu aparato. No hay cuentas ni estadísticas de uso. Se guardan tus preferencias y los ritmos que crees, y puedes quitarlos con «Borrar mis datos».

El riesgo es pequeño: **si borras los datos del navegador, pierdes los ritmos que habías guardado**. No pongas nombres de alumnado a esos ritmos. Todo está explicado en [Privacidad](PRIVACIDAD.md).

## ¿Qué necesitas?

| Tu caso | Ve aquí |
|---|---|
| Quiero empezar ahora | [Ábrela](https://breath.edumind.es) y toca la figura |
| Vuelven del patio o de Educación Física | Toca el nombre de la respiración y elige “Vuelta a la calma”, 4 minutos |
| Doy Infantil | “Flor y vela”, con los pictogramas activados en Accesibilidad |
| Tengo alumnado sordo o ciego | En Accesibilidad: aviso visual y vibración, o voz y sonido |
| Quiero usar los dibujos en otro sitio | Son de ARASAAC y tienen [su propia licencia](CREDITS.md) |
| Algo falla o no se entiende | [Cuéntalo aquí](https://github.com/edumind-es/geobreath/issues), sin datos de alumnado |

## ¿Puedo usarla en mi clase?

Sí. Es gratis y no tienes que pedir permiso. Úsala con tu alumnado y compártela con tu claustro y con quien quieras.

**¿Puedo adaptarla?** También. Si publicas tu versión, mantén la misma licencia libre y cita el original.

**¿Y el logo de EDUmind?** Déjalo tal cual. Puedes usar la app y compartirla gratis con su nombre y su logo, sin pedir permiso ni deber nada. Si la modificas y publicas tu versión, ponle [otro nombre y otro logo](TRADEMARKS.md), para que se sepa que es tuya. Si quieres vender algo con la marca EDUmind, escríbeme antes.

Los pictogramas son la excepción: autor, Sergio Palao; origen, [ARASAAC](https://arasaac.org); propiedad, Gobierno de Aragón (España); licencia CC BY-NC-SA, que no permite el uso comercial.

GeoBreath es un proyecto personal, no un producto oficial de ninguna administración.

**EDUmind® · Luis Vilela Acuña**

<sub>[Software libre](LICENSE): AGPL-3.0 o posterior, o EUPL-1.2, a tu elección. EDUmind® es marca registrada; puedes compartir gratis la app original con su nombre y su logo.</sub>

<details>
<summary><b>Para quien programa</b></summary>

Next.js. La app entera es la portada: funciona en el navegador, guarda las preferencias en `localStorage` y no contacta con ningún otro servidor al abrir. Ocho respiraciones y diez programas, más un editor de ciclos.

**Modo empotrado:** `?embed=1` más `lados`, `segundos`, `patron`, `programa`, `rondas` y `auto=1` en la URL.

### Arrancar en local

```bash
npm install
npm run dev            # http://localhost:3000 (no necesita ningún .env)
npm run build && npm start
```

### Pruebas

```bash
npm run lint
npm test               # vitest: 64 pruebas (secuencias de fases, resp/min, patrones, programas)
```

El CI de GitHub (`.github/workflows/ci.yml`) pasa lint, pruebas y compilación en cada PR. No despliega.

### Cómo modificarlo

- **Añadir un patrón con respaldo:** `src/features/breathing/lib/patrones.ts`, array `PATRONES_GUIA` (id, claves de nombre/descripción y pasos `{ phase: "I" | "E" | "H", seconds }`). Añade las dos claves de texto en `src/lib/i18n.ts` (interfaz `AppTranslations` y los seis idiomas). Las pruebas de `__tests__/patrones.test.ts` comprueban que ningún patrón supera el umbral de retención. Anota el estudio que lo respalda en [EVIDENCIA.md](EVIDENCIA.md).
- **Añadir un idioma:** en `src/lib/i18n.ts` amplía el tipo `Language` y añade el bloque de traducciones; en `src/features/breathing/lib/breathing.ts` súmalo a `LANGUAGE_OPTIONS`; en `src/features/breathing/hooks/useBreathingSession.ts` añade su código BCP 47 a `HTML_LANG`; en `src/lib/useBreathingFeedback.ts` añade la voz del navegador a `speechLocaleMap` y, si grabas clips `I.mp3`, `E.mp3`, `H.mp3` en `public/audio/<idioma>/`, inclúyelo en `CLIP_LANGS`.
- **Añadir un programa:** `src/features/breathing/lib/programas.ts`, array `PROGRAMAS` (id estable, pasos, rondas y título/resumen en los seis idiomas). La duración que se enseña sale sola de pasos × rondas.
- **Cambiar los pictogramas:** sustituye `public/img/inspiro.png`, `exhalo.png`, `aguanta.png` (500×500) y actualiza [CREDITS.md](CREDITS.md) y la atribución de `src/features/breathing/components/FaqDialog.tsx` si dejan de ser de ARASAAC.
- **Estilo:** `src/styles/lamina-v1.css` es el canon compartido de EDUmind (no se edita); lo propio de GeoBreath va en `src/app/globals.css`.
- **Versión:** `package.json`, el pie en `src/app/layout.tsx` y la caché del service worker en `src/app/sw/route.ts` y `public/sw.js`.

### Hecho con IA

Este recurso se ha desarrollado con *vibe coding* con asistencia de IA (Claude Code y ChatGPT), según la [política de IA de EDUmind](https://edumind.es/es/legal/ia). Lo que ha comprobado el autor:

- Los tiempos de los cuatro patrones con respaldo y de los programas (resonancia 5,5-5,5, caja 4-4-4-4, 4-7-8, suspiro fisiológico 2+1/6, coherencia 5-5) y la referencia de Balban et al. (2023), con DOI, en la ayuda y en `CREDITS.md`.
- **Pendiente de revisión del autor:** los tres patrones y los tres programas añadidos el 2026-11-30 y 2026-12-01 (coherencia 5-5, exhalación larga 4-6, exhalación doble 3-6, «Antes de dormir», «Flor y vela») y las referencias de [EVIDENCIA.md](EVIDENCIA.md), localizadas con IA a partir de resúmenes.
- Las pruebas automáticas (`npm test`) y el CI (lint, pruebas, compilación) en cada PR.
- La revisión de licencias y del material de terceros (`CREDITS.md`, `OFL.txt`).
- Los textos que ve el alumnado en los seis idiomas (`src/lib/i18n.ts`).
- La ejecución en navegador de escritorio y móvil, incluido el manejo solo con teclado.

### Documentos

| Documento | Para qué |
|---|---|
| [CONTRIBUTING.md](CONTRIBUTING.md) | Cómo colaborar, también sin programar |
| [DECISIONES.md](DECISIONES.md) | Por qué está hecho así |
| [CHANGELOG.md](CHANGELOG.md) | Qué cambia en cada versión |
| [CREDITS.md](CREDITS.md) | Material de terceros |
| [OPEN_SOURCE_RELEASE.md](OPEN_SOURCE_RELEASE.md) | Qué incluye y qué no esta publicación |
| [SECURITY.md](SECURITY.md) | Cómo avisar de un fallo de seguridad |

</details>
