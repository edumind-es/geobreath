# Privacidad en GeoBreath

Resumen: la respiración funciona **sin cuenta, sin registro y sin analítica**.
Lo único que se guarda son las preferencias, y se guardan en tu navegador.
No existe ninguna zona con cuenta: la que hubo hasta la versión 2.0.3 se
retiró por no encajar con el principio «privacidad primero, local primero».

## Qué guarda el navegador (todo el mundo)

| Dato | Dónde | Cuánto tiempo |
|---|---|---|
| Idioma, figura, segundos por lado, apoyos activos (sonido, vibración, pictogramas, voz), ajustes de accesibilidad (alto contraste, texto grande, aviso visual, cuenta de segundos, menos movimiento), patrones guardados con nombre libre, rondas objetivo | `localStorage`, clave `geobreath:preferencias:v1` (`src/lib/almacenLocal.ts`) | Hasta que pulses **Borrar mis datos** en el editor o borres los datos del sitio en el navegador |
| Caché de la app para uso sin conexión (HTML, CSS, JS, pictogramas, logotipo) | Service worker (`src/app/sw/route.ts`) | Se renueva sola con cada versión; nunca cachea `/api/` |

No hay nombres de personas ni nada identificativo. No se piden permisos de
cámara, micrófono ni ubicación. La vibración y la síntesis de voz del navegador
se ejecutan en el dispositivo.

## Qué guarda el servidor

**Nada.** El servidor sirve ficheros estáticos: no hay cuentas, no hay inicio
de sesión, no hay base de datos y no se registra analítica. Matomo se retiró
en la versión 2.0.3 (antes se cargaba en todas las páginas, sin cookies y
respetando *Do Not Track*).

Hasta la versión 2.0.3 existió una zona opcional con cuenta EDUmind (`/app`)
que guardaba un perfil cifrado en el servidor. Se ha retirado del código, y
el fichero con aquellos perfiles se eliminó del servidor de breath.edumind.es
el 1 de diciembre de 2026. La cuenta EDUmind en sí no la gestiona GeoBreath:
si la usaste aquí y quieres que también se suprima, o tienes cualquier duda
sobre aquellos datos, escribe a contacto@edumind.es.

## Con qué se comunica la app

| Destino | Cuándo |
|---|---|
| El propio dominio de la app | Siempre (ficheros, tipografías servidas en local) |
| edumind.es, gnu.org, eupl.eu, github.com, redes sociales | Solo si pulsas los enlaces del pie (ventana nueva) |

Cookies: ninguna, ni propias ni de terceros.

## Quien despliegue su propia instancia

Este repositorio es una publicación saneada: no contiene bases de datos,
copias de seguridad, registros ni configuración privada (ver
[OPEN_SOURCE_RELEASE.md](OPEN_SOURCE_RELEASE.md)). Quien opere una instancia
responde de sus propias obligaciones de protección de datos (RGPD/LOPDGDD).
La app no necesita ninguna variable de entorno para arrancar.
