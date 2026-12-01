# Decisiones de diseño

Redactado a posteriori el 2026-09-26 a partir del código y de la evaluación
VCER; recoge cómo funciona el recurso hoy y por qué.

## Local-first: la respiración no necesita servidor

La experiencia pública (figura, editor, apoyos, voz) corre entera en el
navegador y funciona sin conexión gracias al service worker. Las preferencias
viven en `localStorage` (`src/lib/almacenLocal.ts`), validadas al leerlas por
si alguien las edita a mano o vienen de una versión anterior. Motivo: el
alumnado no debe necesitar cuenta ni conexión para respirar en clase.

## Sin analítica

Hasta la 2.0.2 se cargaba Matomo (propio, sin cookies, con *Do Not Track*).
Aun así contradecía lo que la app decía de sí misma y la rúbrica VCER lo
puntúa con 0. Decisión (2026-09-26): quitarlo del todo; no hay métricas que
compensen romper la promesa «sin analítica».

## Sin registro ni zona con cuenta

Hasta la 2.0.3 hubo una zona `/app` con inicio de sesión OIDC (Authentik de
EDUmind), programas guiados, favoritos, historial y un perfil cifrado en el
servidor. Decisión del autor (2026-12-01): retirarla entera. No era necesaria
para respirar y contradecía el principio «privacidad primero, local primero»
de EDUmind: el único dato personal que GeoBreath llegaba a tratar existía por
esa zona. Los diez programas pasan a la portada, sin cuenta
(`src/features/breathing/lib/programas.ts`); favoritos, historial y perfil
desaparecen. Se elimina la dependencia `next-auth` y la app deja de necesitar
variables de entorno.

## La figura es la app

Decisión (2026-12-01): la portada es solo la figura, a pantalla completa, y
es el único control para respirar. La versión anterior repartía la pantalla
entre cinco bloques, repetía el botón de inicio tres veces y ofrecía cuatro
caminos distintos para elegir un ritmo; resultaba poco intuitiva. Ahora hay
un único sitio para decidir qué se respira («Elegir respiración»), un panel
de ajustes y otro de accesibilidad, y los tres desaparecen al respirar.

## Accesibilidad por necesidad, no por tecnología

Los apoyos se agrupan por lo que la persona necesita (ver, oír, comprender,
moverse menos), se pueden combinar y se guardan en el dispositivo. Lo que no
debe depender de un ajuste está siempre activo: cada fase se distingue por
palabra, símbolo y color; toda la figura es un botón; teclado y lector de
pantalla funcionan sin configurar nada. Las rutinas y los programas cambian
el ritmo, nunca los apoyos.

## Patrones con respaldo, no por variedad

Los patrones de `src/features/breathing/lib/patrones.ts` existen porque
hay evidencia detrás (resonancia ≈0,1 Hz, caja, 4-7-8, suspiro fisiológico de
Balban et al., 2023). El 2026-11-30 se añadieron coherencia 5-5, exhalación
larga 4-6 y exhalación doble 3-6: los tres sin retenciones, porque la
literatura respalda mejor el ritmo lento y la exhalación alargada que las
apneas. El detalle de cada estudio y sus límites está en `EVIDENCIA.md`, que
también recoge que la caja y el 4-7-8 tienen menos respaldo que respirar a
seis por minuto. Ninguno supera el umbral de aviso de retención (10 s),
y el editor avisa por encima de ese umbral pensando en niñas y niños.

## Pictogramas ARASAAC

Se usan tres pictogramas de ARASAAC (CC BY-NC-SA) como apoyo visual. Su
licencia no es la del código: se acreditan en `CREDITS.md` y en la ayuda, y
quien reutilice la app con fines comerciales debe sustituirlos.

## Sistema visual «lámina»

`src/styles/lamina-v1.css` es el canon compartido por las apps EDUmind y no se
edita; las particularidades de GeoBreath (tema híbrido papel/noche, tokens de
contraste) van en `src/app/globals.css`.

## Licencia doble y marca aparte

AGPL-3.0-or-later o EUPL-1.2 a elección de quien reutilice; la marca EDUmind®
y los logotipos quedan fuera (`TRADEMARKS.md`). El repositorio público es una
publicación saneada sin secretos ni datos de aula (`OPEN_SOURCE_RELEASE.md`).
