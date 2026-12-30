<img src="docs/icono.png" width="88" alt="">

# Traductor en vivo

**Traductor instantáneo para Android.** Escucha lo que suena en el móvil o lo que capta un micrófono, y te lo
dice y te lo escribe en tu idioma mientras siguen hablando. Es gratis.

- **Traduce vídeos y audios** que se reproducen en el móvil, y también lo que oye el **micrófono del móvil**, el de
  unos **auriculares Bluetooth** o uno conectado al **jack de 3,5 mm o al USB-C**.
- **Tú eliges el servicio:** Gemini 4 Live Translate, GPT Realtime Translate o el propio móvil.
- **Funciona sin conexión:** descargas una vez los archivos necesarios y no hace falta internet ni clave.

### [⬇ Descargar para Android](https://github.com/RafaelReyesCarmona/TraductorEnVivo/releases/latest/download/traductor-en-vivo.apk)

Versión 1.13, 61 MB. Android 10 o posterior. [Ver la web](https://rafaelreyescarmona.github.io/TraductorEnVivo/) · [Todas las versiones](https://github.com/RafaelReyesCarmona/TraductorEnVivo/releases)

| Conversación | Botón flotante | Pantalla de lectura |
|---|---|---|
| ![Pantalla principal con la traducción, el original y el botón de grabar](docs/conversacion.png) | ![Ajustes del botón flotante](docs/flotante.png) | ![Pantalla negra con los dos textos](docs/lectura.png) |

**Contenido:** [Vídeos](#vídeos-de-uso-real) · [Qué traduce](#qué-traduce) · [Instalar](#instalar) ·
[Servicios](#servicios-de-traducción) · [Sin conexión](#traducir-sin-conexión) ·
[Botón flotante](#vídeos-y-otras-apps) · [Privacidad](#privacidad) · [Problemas](#si-algo-no-funciona) ·
[Versiones](#versiones) · [Créditos](#créditos-y-licencias)

## Vídeos de uso real

| Del alemán al español | Del inglés al español |
|---|---|
| [<img src="docs/video-aleman.jpg" width="280" alt="Reproducir: un móvil traduce un reportaje en alemán">](https://rafaelreyescarmona.github.io/TraductorEnVivo/#video) | [<img src="docs/video-ingles.jpg" width="280" alt="Reproducir: un móvil traduce un documental de la NASA en inglés">](https://rafaelreyescarmona.github.io/TraductorEnVivo/#video) |

Pulsa una imagen para verlos en la web. Cada uno está grabado con un móvil, en una sola toma.

- Vídeo traducido: [Die wichtigsten Klimafaktoren](https://commons.wikimedia.org/wiki/File:Die_wichtigsten_Klimafaktoren_(ZDF,_Terra_X)_720p_50FPS.webm), ZDF/Terra X/Story House Productions/Gruppe 5/Luise Wagner, Jonas Sichert, Andreas Hougardy, Rudi Kirschen, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Fragmento grabado en la pantalla de un móvil, con la traducción de la app.
- Vídeo traducido: [The Color of Space](https://commons.wikimedia.org/wiki/File:The_Color_of_Space_-_A_NASA_Documentary_Showcasing_the_Stories_of_Black_Astronauts.webm), NASA, dominio público en Estados Unidos. Fragmento grabado en la pantalla de un móvil, con la traducción de la app.

## Qué traduce

| Fuente | Para qué | Dónde se elige |
|---|---|---|
| **Vídeos y audios del móvil** | Lo que reproduce otra app, grabado o en directo. | Menú → **Botón flotante** → **Este móvil** |
| **Micrófono del móvil** | Conversaciones, charlas o una televisión. Es el que mejor capta a los demás. | **Micrófono** → **Móvil** |
| **Auriculares Bluetooth** | Para no sacar el móvil, si la otra persona está muy cerca. | **Micrófono** → **Auriculares** |
| **Micrófono por cable** | De solapa o de mesa, en el jack de 3,5 mm o el USB-C. | **Micrófono** → **Por cable** |

Para usar cualquier micrófono hacen falta auriculares, porque si no la app se oiría a sí misma. Al traducir lo que
suena en el móvil, la traducción también puede salir por el altavoz.

Mientras traduce puedes leer los dos idiomas en una **pantalla negra** que no se apaga y **grabar** el audio original,
el traducido y el texto.

## Instalar

1. Abre esta página en el móvil y [descarga la APK](https://github.com/RafaelReyesCarmona/TraductorEnVivo/releases/latest/download/traductor-en-vivo.apk).
2. Ábrela. La app no está en Google Play: Android pedirá permiso para instalar desde el navegador y puede
   avisar de que no conoce al desarrollador.
3. En **Ajustes**, elige el servicio de traducción y pega tu clave, o elige **En este móvil** y pulsa
   **Descargar lo necesario**.
4. Conecta los auriculares, elige los idiomas y pulsa **Empezar a traducir**.

Para actualizar, instala la versión nueva encima. Se conservan los ajustes y las descargas.

## Servicios de traducción

| | Gemini 4 Live Translate | GPT Realtime Translate | En este móvil |
|---|---|---|---|
| Internet | Sí | Sí | Solo para descargar los modelos |
| Clave API | [De Google](https://aistudio.google.com/apikey) | [De OpenAI](https://platform.openai.com/api-keys) | No hace falta |
| Traduce a | 78 idiomas | 13 idiomas | 59 idiomas |
| Idioma de quien habla | Se elige o lo detecta | Lo detecta | 28 idiomas; se elige o lo detecta |
| Quién recibe el audio | Google | OpenAI | Nadie |

Google y OpenAI pueden cobrar por el uso de tu clave. Consulta sus precios antes de empezar.

## Traducir sin conexión

| Descargar y elegir voz | Voces de Piper |
|---|---|
| ![Ajustes con el servicio En este móvil](docs/sin-conexion.png) | ![Lista de voces de Piper en español](docs/voces.png) |

- En **Ajustes**, elige **En este móvil** y pulsa **Descargar lo necesario**. La app calcula qué falta para tus idiomas.
- De inglés a español se descargan unos 92 MB. Español, inglés, francés y alemán usan un modelo ligero.
- Los demás idiomas y la detección automática necesitan 475 MB y un móvil con 6 GB de memoria o más.
- **Voces de Piper** ofrece 175 voces en 42 idiomas. Cada una se instala como un motor de voz de Android y
  solo puede haber una: la nueva sustituye a la anterior.
- Es menos preciso que los servicios en línea y gasta más batería.

## Vídeos y otras apps

En el menú, abre **Botón flotante**, elige **Este móvil** y pulsa **Empezar con botón flotante**. Android
pedirá compartir la pantalla: elige la pantalla entera. La app solo usa el sonido.

- El botón se arrastra a cualquier sitio, o se esconde en una **franja en el borde**.
- Su menú activa o detiene la traducción y regula el volumen del original.
- La traducción suena en los auriculares o, si no hay, en el altavoz.
- Algunas apps, como las de vídeo de pago, no permiten capturar su sonido y no se pueden traducir.

## Privacidad

- **Con Gemini o GPT**, el audio va directamente de tu móvil a Google u OpenAI mientras la traducción está en
  marcha.
- **En este móvil**, el audio y el texto no salen del teléfono. ML Kit envía a Google datos técnicos de uso,
  no lo que se dice.
- Las claves se guardan cifradas en el móvil. Las grabaciones quedan en `Music/TraductorVivo` y
  `Documents/TraductorVivo`. Pide permiso antes de grabar a otras personas.

## Si algo no funciona

| Problema | Solución |
|---|---|
| El servicio rechaza la conexión | Revisa la clave y el saldo de tu cuenta en Google u OpenAI. |
| No se traduce un vídeo | Esa app puede impedir que se capture su sonido. |
| No se oye la traducción | Sube el volumen multimedia. El del altavoz es distinto del de los auriculares. |
| Entiende mal a la otra persona | Usa el micrófono del móvil, cerca de quien habla: el de los auriculares capta sobre todo tu voz. |
| Avisa de que el móvil no llega a tiempo | Elige el idioma en **Hablan en** en lugar de la detección automática. |
| No encuentra el micrófono por cable | En algunos móviles hay que activar la conexión OTG en los ajustes. |

Si no se arregla, [cuéntalo aquí](https://github.com/RafaelReyesCarmona/TraductorEnVivo/issues) con el modelo de tu móvil y la versión de Android.

## Versiones

**1.13** (30 de diciembre de 2026)

- Contacto con el autor en la página de GitHub

**1.12** (29 de diciembre de 2026)

- Volumen del original en el botón flotante, también con el micrófono
- Elección del micrófono en la pantalla del botón flotante

**1.11** (29 de diciembre de 2026)

- Botón para empezar y detener la grabación mientras se traduce

**1.10** (29 de diciembre de 2026)

- Micrófonos por cable, en el jack o en el USB-C
- Botón flotante que se puede esconder en una franja al borde de la pantalla
- El botón flotante recuerda su sitio y su menú se cierra al tocar fuera

**1.9** (28 de diciembre de 2026)

- Donaciones con la cantidad elegida en la app
- «Vídeos y otras apps» pasa a llamarse «Botón flotante»

**1.8** (28 de diciembre de 2026)

- Botón para conseguir la clave API de cada servicio
- Donaciones más sencillas: la cantidad se elige en PayPal

**1.7** (28 de diciembre de 2026)

- Voces de Piper: se eligen por versión, idioma y género, y se descargan desde la app
- Donaciones corregidas
- Icono con sombra

**1.6** (28 de diciembre de 2026)

- Menú rediseñado, con selector de tema claro y oscuro
- Traducción de vídeos también por el altavoz del móvil
- Donaciones voluntarias con PayPal

**1.5** (28 de diciembre de 2026)

- Traducción sin conexión más fluida cuando hablan sin pausas, como en las noticias
- La voz del móvil se adapta al ritmo de quien habla

**1.4** (28 de diciembre de 2026)

- Traducción en el propio móvil, sin conexión ni clave API
- Elección del motor de voz del móvil, también con voces de Piper

**1.3** (28 de diciembre de 2026)

- Volumen del audio original, en los ajustes y en el botón flotante

**1.2** (27 de diciembre de 2026)

- Traducción de vídeos y otras apps, con botón flotante
- Menú lateral y página de información
- Animación de arranque

**1.1** (27 de diciembre de 2026)

- Elección del idioma en el que hablan
- Pantalla de lectura siempre encendida
- Mejor escucha con los auriculares

**1.0** (27 de diciembre de 2026)

- Traducción en vivo con el micrófono de los auriculares o del móvil
- Servicios de Gemini y OpenAI
- Grabación y texto de la conversación

## Créditos y licencias

La app se puede descargar y usar gratis. El código no está publicado y se reservan todos los derechos.

| Proyecto | Para qué | Licencia |
|---|---|---|
| [k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) | Reconocer la voz sin conexión | Apache 2.0 |
| [Silero VAD](https://github.com/snakers4/silero-vad) | Detectar silencios | MIT |
| [Kroko-ASR](https://huggingface.co/Banafo/Kroko-ASR), de Banafo | Modelos de voz ligeros | CC BY-SA |
| [Nemotron 3.5 ASR](https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b), de NVIDIA | Modelo de voz para todos los idiomas | OpenMDW 1.1 |
| [ML Kit](https://developers.google.com/ml-kit/terms), de Google | Traducir sin conexión | Términos de ML Kit |
| [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices) | Voces opcionales | La de cada voz |

Proyecto independiente, sin relación con Google, OpenAI, JBL, ZDF, la NASA ni los autores anteriores. Desarrollado con ayuda
de inteligencia artificial.

¿Te resulta útil? Puedes [apoyarlo con una donación](https://paypal.me/recaf). ¡Gracias!
