# Historial de cambios

## Unreleased

- Show the active channel assignment in Beat FX. Apply the DDJ-FLX4 channel switch to CH 1, CH 2 or both and clear previous assignments on connection.

- Read physical mixer, tempo, Beat FX routing and Vinyl controls from the DDJ-FLX4 at startup and connection. Refresh USB MIDI ports automatically on Linux and retain the selected mapping when reconnecting.

- Keep REVERB active when adjusting its decay on X-PAD while Beat FX is already on.

- Use black backgrounds and high-contrast text in the Beat FX selector and Bank menus.

- Tune Beat FX ECHO to the FLXXX3 feedback of -3 dB per repeat and 1.5× repeat output, using the existing RX3 ring-out.

- Tune Beat FX PHASER to the FLXXX3 sweep range of 1.0 and feedback of 0%.

- Tune Beat FX FLANGER to the FLXXX3 sweep width of 6.39 ms and feedback of 25%.

- Add FILTER SWEEP to Beat FX and Bank. Its low-pass cutoff sweeps up and down over one X-PAD interval.

- Add TRANS to Beat FX and Bank. X-PAD sets the interval between rhythmic cuts, and LEVEL/DEPTH controls how fully the sound is cut.

- Add DELAY and PING PONG to Beat FX and Bank with exact X-PAD repeat intervals. DELAY has one stereo repeat by default, and PING PONG alternates repeats between left and right.

- Add STRETCH to Beat FX and Bank. X-PAD sets the captured interval and the time it takes for the repeated audio to slow down and fall in pitch.

- Add ENIGMA JET, MOBIUS SAW and MOBIUS TRIANGLE to Beat FX and Bank. X-PAD sets the full sweep cycle, and the BEAT buttons extend it to 64 beats.

- Add SPIRAL and HELIX to Beat FX, including Bank registration and X-PAD beat lengths. SPIRAL raises the pitch in the feedback path and rings out on release. HELIX blends a captured beat loop with the live signal via Hold.

- Add SLIP ROLL to the Beat FX selector and Bank. X-PAD selects the capture length, and LEVEL/DEPTH sets how much loop audio is layered over the live signal.

- Add LOW CUT ECHO and ROLL to Beat FX, including Bank registration and exact X-PAD beat lengths. LOW CUT ECHO filters the repeats and feedback and rings out after release. ROLL captures and repeats the selected interval while the effect is held.

- Let ECHO repeats and REVERB decay continue after Beat FX OFF and X-PAD release. Stop sending new audio to the effect at release, preserve the dry signal, and keep the existing Bank and controller activation states.

- Prioritize USB deck LOAD over browser waveform, artwork and analysis reads. Cancel stale waveform work while scrolling and bound analysis prefetch to the first 120 rows. Validate the USB export around grouped waveform reads while retaining each ANLZ file's fingerprint checks.

- Restore FLX4 SHIFT + BROWSE short presses to BACK while preserving the held SHORTCUT gesture and preventing duplicate or covered-page navigation.

- Increase Smart CFX filter resonance to Q=1.5 across all three presets while preserving center bypass and previous QuickEffect settings on disable.

- Add DJM-inspired Beat FX starting points for ECHO, REVERB, FLANGER and PHASER, with softer reverb highs and controlled echo decay. Match FLANGER DSP cycles to exact short and 3/4-beat X-PAD selections, and allow BEAT buttons to reach 8 and 16 beats. These use Mixxx DSP and await listening comparison with hardware.

- Update USB play history incrementally by session and track ID instead of rescanning every played track and catalog each second. Preserve playback order, deduplication, save retries and device replacement isolation.

- Retain browser waveform and artwork caches across playlist, search and screen changes. Adapt their byte budgets to total and available RAM, evict old entries under pressure, and show USB artwork in regular, expanded and search track lists.

- Keep GUI USB state queries responsive during rating, playlist/history and performance saves. Serialize PDB validation with writes, reject revoked commits, and avoid publishing stale save results after disconnection.

- Project USB tracks off the GUI thread for LOAD, double-click, headphone touch preview and CONTINUE. Discard superseded or disconnected requests, recheck playing-deck protection, and prevent released previews from starting late.

- Show each deck's artwork at the right edge of its PERFORMANCE track-title rail, including exported Rekordbox USB covers and a placeholder when no image is available.

- Batch background USB analysis validation, yield to explicit track loads, and cancel between tracks on list changes. Reuse inspected metadata without rereading the PDB while retaining full validation for explicit loads and waveform payloads.

- Reset ECHO delay history in constant time when disabling the effect, preserving silent restarts and delay/feedback behavior without clearing several MiB in the audio callback.

- Restore DDJ-FLX4 Smart CFX LED feedback when the controller initializes before the native skin controls; attach feedback when they become available without resetting an active effect.

- Keep Linux desktop shortcuts on the latest successfully published build across versions and build directories, including direct CMake builds. Refresh bundled controller mappings on launch with backups while preserving user settings and library data.

- Make Smart CFX UI tests independent of physical controller discovery and initialize mouse input before opening the first headless preset menu.

- Read Rekordbox analysis in the background when a playlist or track list opens, prioritize visible waveform previews, and refresh rows progressively without loading tracks to a deck. Cancel queued reads on list changes and discard stale or disconnected USB results.

- Apply the latest DDJ-FLX4 knob positions immediately when Smart CFX is enabled, including movements made while off, without restoring stale positions from queued controller notifications.

- Keep DDJ-FLX4 CFX knob movements from affecting audio while native Smart CFX is off; remember positions for the next activation.

- Select and preview browser playlist folders and playlists with a tap or click; tap the selected item again to open it without a double-tap time limit. Add a visible ◀ BACK button, available during search, and restore parent folder titles when navigating back.

- Add touch-accessible APP MENU buttons in PERFORMANCE and BROWSE to show or hide the application menu bar without a keyboard, including on Raspberry Pi.

- Fit application windows to the available screen area and keep oversized operation dialogs scrollable, including on smaller or scaled displays.

- Keep the startup audio-output warning attached to the main window so an unconfigured output cannot leave the app waiting behind its launch screen.

- Add DDJ-FLX4 Smart CFX controls: on/off, SHIFT preset menu, independent 14-bit CFX knobs and LED feedback. Provide Nautic ECHO + FILTER, REVERB + FILTER and standalone FILTER presets (minus: LPF, plus: HPF), dry center bypass and restoration of previous QuickEffect settings on exit. The PERFORMANCE topbar offers one-tap on/off and an anchored preset menu. These use Mixxx DSP; rekordbox's proprietary presets and Smart Fader remain outside this implementation.

## 2.0.0 — 2026-10-13

- Correct Windows MY SETTINGS atomic saves by releasing validation handles before replacing files; configure standalone native logo-test resources explicitly.

- Integrate the existing TOOLS operations into UTILITY, grouped as DECK, MIXER, EFFECTS, BROWSER, RECORDING, DISPLAY and GENERAL. MENU and established controller gestures open the unified table. Use BROWSER’s black/gray rows and gray column divider; restore the selected row on submenu return. Remove hardware-only and unimplemented placeholder rows. Keep live shared settings and preview/apply/cancel editing, per-deck Auto Cue persistence and time-scale fallback when phrase data is absent. Replace the REMAIN font symbol with a scalable vector stopwatch.
- Add the separate SOURCE MY SETTINGS panel with LOAD, BACKGROUND COLOR and WAVEFORM COLOR. Expose SOURCE, BROWSE, TAG LIST, PLAYLIST, SEARCH and MENU in the BROWSE/SOURCE header; preserve the original PERFORMANCE topbar; use the highlighted SOURCE USB for navigation and settings loading. Keep controller gestures and SHORTCUT access unchanged. Save Nautic USB accents separately from rekordbox files.
- Remove the large TOOLS entry from the SOURCE device list; retain header/SHORTCUT access and make the existing BACK button selectable after the last action in every encoder tool menu.

- Preserve RX3 overview colors near track end and after completion by removing the red background and outline; retain playing-address blinking and all other end-warning behavior.

- Make SHORTCUT CLOSE reachable immediately after TOOLS with the browser encoder; a short press closes the panel and restores the underlying page.
- Keep a two-reference-pixel black gap between the main waveform lanes and the right-side Beat FX panel.

- Correct safe FILTER loading and REVERB signal send/decay control. Add exact ECHO/PHASER/TREMOLO X-PAD fractions, six-second ECHO storage and correct steady-delay read-head advancement. Allow held bank replacement and encoder-operated BEAT FX effect, intensity, routing, tempo and bank controls. Keep the full RX3 effect catalogs deferred.

- Add shared microphone EQ, low-cut and normal talkover controls, native audio processing tests and USB mixer-setting round-trips. Define local/remote Link Export requirements without claiming a live connection.

- Add native RX3 Gate Cue/Beat Loop/Release FX workflows, headphone preview, retained Memory Cues/Active Loops and explicit USB performance saves with imported timing preservation.
- Add shared encoder-operated TOOLS, tags/playlist favorites/combined filters/related keys, USB playlist/history writes, asynchronous MY SETTINGS SAVE, Auto Cue levels, CONTINUE/EJECT LOCK and guarded REC start/stop/split/duration. Inspect the actual macOS filesystem and mounted-device identity. Keep established controller gestures; Link Export and registered MATCHING integration remain in progress.

- Refine the Beat FX sidebar title, field insets, centered effect name, readout rows/units and routing/page selected states from the supplied visual reference.
- Remove inactive deck card outlines in PERFORMANCE and the browser footer while preserving the selected deck white outline.
- Match the supplied STATUS pad-strip spacing across both decks and all eight modes: eight reference pixels below the title and ten between pad rows, within the existing 70-pixel page.

- Add four persistent Beat FX favorites and a momentary contextual X-PAD; remove the erroneous deck-loop connections and keep view switching independent of effect activation. Adapt the X-PAD to beat fractions, semitone cells or a continuous rail with end arrows and a gray center gradient, with a neutral gray idle rail and momentary cyan highlight. Keep the current favorite selected after momentary X-PAD release and mark selected favorites and beat/pitch cells with a one-pixel white outline. Keep discrete cells neutral gray/white while held and reserve cyan feedback for the continuous rail. Show Beat FX names in uppercase with slightly larger Bank/chooser/selector fonts. Every empty slot appears as a blank black rectangle and opens an independent mouse effect chooser, regardless of the current effect. Curate the Bank and RX3 selector to eight available performance processors; exclude utility/EQ processors and offer individual repair of old utility favorites. Registering the current processor preserves its activation and parameters.

- Blink the complete overview playing-address bar near the track end, with the existing configurable warning threshold and faster cadence below 15 seconds.

- Allow dragging the frameless window from its empty top margin without intercepting REMAIN or other controls.

- Fix automatic BROWSE reopening after VIEW in FLX6, FLX4 and shared Pioneer/Roland adapters by retaining page-selection triggers.

- Restore the complete empty-deck logo by switching between exclusive logo/waveform pages, with independent deck cards and correct timer/INFO restoration.

- Keep active loops enabled when jumping to a normal Hot Cue, retaining duration and quantized phase without rewriting stored loop cues.

- Add cached-audio EMERGENCY LOOP for lost USB playback sources, limited transport, per-deck emergency presentation and recovery through a valid load.
- Recover precise constant exported BPM from PQTZ and explicitly align controller SYNC phase; retain genuine variable-tempo grids.
- Keep the full SHORTCUT footer clear and separate USB slot, device name and grouped waveform/settings rows.

- Add INFO track details, contextual Information Jump, USB rating edits with bounded recovery backup, and waveform-color button samples.

- Restrict selected-deck changes to explicit display targets and PERFORMANCE LOAD; preserve BROWSE loading.
- Add the RX3 SHORTCUT panel, two-second context-aware BROWSER gestures, touch/encoder editing and persistent settings.
- Replace brightness/mixer-mode hardware rows with JOG RESPONSE, PLAYBACK SETTINGS and CROSSFADER CURVE.
- Import validated rekordbox USB MY SETTINGS while both decks are paused, with supported/unsupported reporting and no USB writes.
- Implement fractional quantization, hot-cue recall policy, jog response, controller vinyl stop, mixer curves and routed effect activation quantization.
- Render range numerals with a one-pixel stroke; use green 6%, red 10%, white 16% and unboxed A.HOT CUE-colored WIDE.
- Match SHORTCUT's black background, #007CE0 active selections, standard buttons and compact BROWSE footer; hide native waveform surfaces while open.
- Add a standalone monotonic countdown timer with presets, persistent history, numeric entry, pause/resume and a shrinking progress rail.
- Add individual TIME/REMAIN short taps and AUTO CUE holds, persistent per-deck choices and corresponding overview shading and end-of-track warnings.
- Align TEMPO/BPM readouts and add the two-pixel #00839E track-title top border.
- Increase BROWSE PREVIEW waveform height with per-track scaling while preserving row geometry, dynamics, silence and band colors.
- Resolve the system default audio output at every launch for MASTER, including profiles that previously saved another interface. Preserve compatible independent headphone/input routing.

- Restore SLIP transport with an independent background playhead for Vinyl pause/scratch, loops, held hot cues (four-beat limit) and reverse (eight-beat limit). Keep SLIP armed after actions, clear it on track load/eject, and support held SLIP LOOP pads with SLIP off.
- Show a yellow audible playhead, white overview background playhead and SLIP deck indicator. Add persistent SLIP FLASHING (ON by default); Hercules PLAY/assigned Hot Cue feedback follows this option independently of the active SLIP lamp.

## 1.9.1 — 2026-10-07

- Fix mutually exclusive ZOOM/GRID highlights, add 4 px black gaps between GRID tools, and align STATUS pad-page titles and buttons.
- Refresh Hercules Inpulse 500 pad feedback after loading or unloading tracks, including restored Rekordbox hot cues.

- Integrated signed updates with immediate installation or installation on quit.
- Optional background downloads, playback safeguards and profile-preserving Windows upgrades.
- STATUS inset, exact accent colors and reference readout typography.
- Fullscreen scaling while retaining the 1280×800 windowed canvas.

- Keep selected-deck focus stable during playback and restrict waveform wheel input to shared zoom.
- Match thin numeric deck readouts and the QUANTIZE/A.HOT CUE accent.

## 1.9.0 — 2026-10-07 (development)

- Continuous one-pixel gray USB browse divider, without left-list scrollbar gaps; preserves navigation through overflowing lists.

- Active deck follows user interaction independently of MASTER, with white selection outlines.
- Two-second PERFORMANCE BROWSER hold activates GRID; the encoder shifts the selected grid, with red full-height downbeats and per-deck GRID tools.
- Centered pad mode dividers, directional BEAT JUMP corner tabs and bold numeric displays except HOT CUE pads.
- Compact STATUS / BEAT FX and MASTER geometry, spaced TEMPO label and green 6% range chip.
- Both fixed deck wave pairs blink together; macOS RX3 opens as a frameless 1280×800 window.

- Immediate USB category previews, stable USB slot labels, RX3 category ordering, and two browse columns.
- Distinct category and content focus for controller and touch navigation.
- Touch search keyboard, empty-query handling and compact results with INFO.
- Artist/album/history previews, RELATED KEY placeholder, and deck-based harmonic/tempo matching.
- Temporary read-only USB folder playback for unexported files.
- Twelve complete track rows and sidebar height fitting; lower deck badge position.

## 1.8.0 — 2026-10-04

- DECK: texto y número compactos, ondas vectoriales animadas solo durante PLAY;
  tres tamaños y un intervalo apagado, ciclo aproximado de 800 ms.

- OVERVIEW: eje gris por delante del PLAYHEAD y blanco hasta su posición actual.
- BPM: MASTER llega al borde derecho con texto centrado; la etiqueta BPM se
  acerca al borde izquierdo en PERFORMANCE y BROWSER.
- BROWSER: texto #01FF02 y triángulo PLAY durante la reproducción en cualquier deck.
- Verde #008A01 después de 60 segundos de reproducción real en la sesión; pausa y saltos no suman el tiempo saltado. Las escuchas breves vuelven a blanco.
- Nota musical vectorial con H solo para lossless, incluyendo distinción ALAC/AAC dentro de M4A.
- Iconos vectoriales de categorías y margen uniforme de 2 px en STATUS / BEAT FX.
- Corrige la desconexión de controladores ya destruidos durante la eliminación diferida de preferencias; vacía la lista de dispositivos antes de eliminarlos.

## 1.7.0 — 2026-10-04

- BLUE, RGB y 3Band se aplican a waveforms principales, overviews de ambos
  modos y previsualizaciones de la biblioteca. Caché de previews por estilo.
- CUE y comienzo del loop usan solo un triángulo blanco de 8 × 7; se eliminan
  las líneas y cajas de estos marcadores y el marcador de fin de loop.
- Conserva la región sombreada del loop y elimina el conteo azul de bars junto
  al playhead.
- Playhead rojo en pausa y blanco en reproducción, con un grosor de 2 en la
  waveform principal y de 2 en los overviews.
- El triángulo de CUE se dibuja por encima del playhead al coincidir.
- HOT CUE en los márgenes exteriores, con altura de downbeat y un pequeño
  tramo del tick visible hacia la waveform; conserva la paleta existente.
- Overview con línea inferior blanca de mayor grosor, separación y playhead
  más grueso. HOT CUE de mayor tamaño, con solapamiento progresivo A → H
  independiente de su orden temporal; los inferiores van en la franja inferior.
- WAVEFORM DIVISIONS en preferencias de Waveforms: TIME SCALE por defecto,
  marcas cada 30 segundos, o PHRASE con los bloques PSSI exportados por Rekordbox.
  Lee PSSI normal/cifrado y lo proyecta sobre PQTZ con el ajuste del decoder.
- Elimina referencias a páginas de controlador retiradas al volver a
  detectarlos, evitando un cierre inesperado al aceptar preferencias.
- Reduce la sensibilidad del borde de la Hercules Inpulse 500 en reproducción
  y amplía la progresión entre giro suave y rápido para dosificar la corrección
  de fase. Mantiene scratch, búsqueda en pausa, SHIFT, loops y beatgrid.
- Sin relación fija entre vueltas y beats. Validación física frente a XDJ/CDJ
  pendiente; pruebas de handlers en decks 1–4 aprobadas.

## 1.6.0 — 2026-10-04

- Consulta una vez al iniciar la última release estable pública de NauticMixxx.
- Aviso en inglés con versión instalada/nueva y Download, Later y Skip this version.
- Descarga manual desde GitHub; omisión persistente para esa versión.
- Consulta asíncrona con límite de cinco segundos; sin conexión o ante errores continúa sin avisos.
- Cancela el aviso si comienza la reproducción o Auto DJ, sin repetir consultas durante la sesión.
- Compara la versión propia del producto, independientemente del motor Mixxx 2.5.6.
- Habilita conexiones salientes en el sandbox macOS sin credenciales de Apple.

## 1.5.1 — 2026-10-03

- Corrige el bloqueo de Core Audio al aplicar cambios de salida de cabina con Hercules y M2.
- Finalización de streams sin mutex; reloj del motor detenido primero e iniciado al final.
- Pruebas de regresión para callback tardío y cambios repetidos de cabina.

## 1.5.0 — vista previa pública

- ASSISTANT mantenido 600 ms sale de BROWSE sin cargar pista; pulsación corta abre SOURCE al soltar.
- La app y los perfiles nuevos usan inglés por defecto (`en_US`).

- Añade presets completos RX3 para Pioneer DDJ-400, DDJ-SX, DDJ-SX2,
  DDJ-SX3, DDJ-WeGO3 y Roland DJ-505. Integra selección automática por
  modelo y navegación de USB, categorías y pistas sin mouse. El DDJ-FLX4
  conserva su preset completo. Guía y límites en
  `docs/CONTROLLERS-RX3-1.5.md`.
- Inicia la calibración del borde de los jog wheels del Hercules DJControl
  Inpulse 500. En reproducción, la nueva curva refuerza los giros lentos y
  limita los rápidos; scratch, búsqueda en pausa y SHIFT mantienen sus rutas.
  Parámetros, fundamento y ensayo físico pendiente en
  `docs/JOG-CALIBRATION-1.5.md`.

## 1.4.0 — 2026-10-03

- Corrige la diferencia entre los tiempos de MP3 exportados por Rekordbox y
  el audio que CoreAudio entrega sin delay del encoder. La compensación depende
  del archivo y del decodificador abierto; se aplica a grid, cues y loops.
- Las waveforms ANLZ conservan su reloj de 150 columnas/s y comparten el origen
  temporal del audio, sin estirar el padding sobre la duración decodificada.
- Mantiene los tiempos del export y los WAV intactos; los cues anteriores al
  inicio decodificado se limitan a cero y los loops sin audio se descartan
  únicamente de la proyección temporal.
- Validación con la playlist METRONOME, WAV/MP3 a 44,1 y 48 kHz, 64 beats y
  ocho seeks repetidos al CUE. Detalles en docs/BEATGRID-TIMING-1.4.md.
- Las candidatas macOS de test arrancan con un perfil propio desde Finder o
  el lanzador, con mapeos resueltos dentro de su sandbox.
- Centra el logo inicial en el ancho completo de la ventana, compensando
  el espacio del panel BEAT FX también al escalar la skin.

## 1.3.1 — 2026-10-02

- Corrige el fallo al iniciar el mapeo Hercules DJControl Inpulse 500 cuando el control de la página lateral aún no existe. El botón consulta el estado actual al pulsarlo.
- Incluye el mapeo DDJ-FLX4 con navegación RX3 aportado por la comunidad y validado por pruebas automáticas; pendiente de prueba física.
- Actualiza los paquetes nativos macOS y Windows, preservando el icono propio de NauticMixxx.

## 1.3.0 — 2026-10-01

- El USB Rekordbox se detecta y prepara en segundo plano al iniciar la app o
  conectar el dispositivo, sin depender de abrir SOURCE.
- SOURCE conserva la selección durante la lectura y muestra el contenido al
  terminar. El estado proviene de la sesión real, sin el plazo artificial de
  15 segundos ni la página HTML original de Rekordbox.
- Las conexiones nuevas requieren conceder acceso a macOS una vez cuando el
  sistema no dispone de una autorización previa.
- SOURCE muestra primero las categorías visibles y su orden exportado en el USB.
  Resaltar una categoría o carpeta no abre su contenido; ENTER lo confirma y
  BACK regresa al nivel anterior.
- SOURCE mantiene el dispositivo en espera hasta que el catálogo, las playlists
  y las categorías estén listos. No permite entrar durante la lectura ni
  presenta las dos categorías provisionales.
- Al resaltar una playlist se ven sus pistas en el panel derecho, sin entrar
  ni cargar una pista. Las carpetas muestran sus playlists hijas. ENTER o doble
  clic abre la playlist y conserva la tabla completa actual.
- Las listas finales ocultan la columna intermedia y muestran PREVIEW, TRACK,
  ARTIST, BPM y GENRE. ARTIST, ALBUM y otros filtros se resuelven desde el
  catálogo temporal, sin recurrir a la biblioteca local.
- La revisión de prueba r2 calcula el ancho de BPM con la misma fuente que
  dibuja sus valores y asigna a GENRE el doble de ese ancho. Ambas columnas
  muestran una fuente normal más compacta y con menos espacio entre letras.
- HISTORY tiene lector de índices propio. MATCHING y FOLDER conservan su
  entrada exportada y muestran COMING SOON. REC queda reservado para una
  versión futura y no aparece si el USB no lo exporta.
- Parches nativos 0013–0014; arranque con el USB NAUTICBOY ya conectado y
  lectura real del menú comprobados en macOS. Conexión en caliente, historial
  con datos y comparación física con RX3 siguen pendientes.
- El icono canónico está en `branding/`; se retiró su copia antigua dentro de
  `packaging/` y los scripts de publicación dejaron de depender de ella.
- El instalador nativo Windows x64 1.3.0 pasó 78 pruebas y una instalación
  y desinstalación silenciosa en el runner público. Usa el icono canónico de
  `branding/`. Las pruebas físicas con controlador y USB en Windows siguen
  pendientes.

## Actualización de waveforms — candidata de calibración

- Blue/RGB recuperan signo y nivel real del PCM durante la carga; conservan el
  color ANLZ y no escriben caché ni activan análisis automático de la biblioteca.
- Overview extendido Blue/RGB con gradientes y altura medidos en las capturas.

- Datos independientes PWV3/PWV5/PWV7 y PWAV/PWV4/PWV6; RGB big-endian,
  blancura Blue conservada y orden 3-Band validado con tonos conocidos.
- Detalle y overview comparten el estilo. El segundo selector permite fijar
  las ondas o seguir los EQ del mixer. 3-Band es el valor inicial.
- Contador hasta el marcador bajo la Key, separado de la posición compás.beat.
- Marcas de pulsos blancas únicamente encima y debajo de la onda desde el
  primer sonido; las rojas de compás sobresalen dos píxeles hacia fuera.
- Modelo experimental entrenado con 01–06 y validado con 07–09, sin activarlo
  automáticamente en el reproductor.
- **La réplica píxel a píxel no está alcanzada.** Véase
  [informe cuantitativo y comparaciones](docs/calibration-v2/REPORT.md).


## 1.2.0 — 2026-09-28

- Política USB Rekordbox aplicada desde el primer arranque en macOS y Windows:
  sin selector de biblioteca local, escaneo, análisis, ReplayGain ni caché de
  formas de onda.
- Pioneer Cue, pitch ±6 %, primer sonido, tiempo restante, motor Rubber Band
  Finer, normalización visual y cuenta de pulsos hasta el próximo marcador.
- Tres vistas de onda: BLUE, RGB y 3Band. Los bucles y hot loops nuevos usan
  naranja `#FF8800`.
- Selección automática del mapeo RX3 de Hercules DJControl Inpulse 500 al
  detectarlo al inicio; retirado el preset genérico duplicado.
- Parche nativo 0012 y recetas de compilación de ambas plataformas actualizadas.

## 1.1.0 — 2026-09-28

- Lienzo de referencia de 1280×800 que ocupa toda el área cliente y adapta las
  ondas al tamaño de la ventana, manteniendo el escalado uniforme del texto.
- Proporciones medidas sobre las referencias RX3: cabecera, información lateral,
  separación entre ondas, franja de modos y tarjetas inferiores.
- Cuadrícula inferior alineada con el borde de STATUS / BEAT FX; el espacio
  flexible del panel lateral queda encima de ZOOM / GRID.
- Cursor rojo de dos píxeles de referencia en ondas, overviews y BROWSE,
  compatible con los renderizadores clásicos y OpenGL.
- Parche 0011 reproducible y metadatos de compilación derivados de VERSION.
- Paquete Windows reorganizado con BAT de instalación y desinstalación junto a una carpeta de archivos;
  el instalador informa el avance, muestra mensajes en inglés y valida que el
  ejecutable y los once parches correspondan a 1.1.0.
- Edición Windows de sólo skin: descarga Mixxx oficial 2.5.6 si falta, ofrece
  perfil paralelo o actualización del perfil habitual, respalda la skin 1.0+
  existente y no distribuye un ejecutable propio.
- El instalador Windows detecta la aplicación NauticMixxx 1.0,
  actualiza la skin de su carpeta y perfil sin descargar otro Mixxx, y crea un
  único acceso directo NauticMixxx con el icono propio.
- El desinstalador localiza todas las versiones en las carpetas NauticMixxx,
  elimina el perfil independiente, accesos y cachés; en el perfil compartido
  retira sólo los componentes RX3.
- Mensajes de instalación y configuración macOS en inglés, guía de instalación
  en inglés y acceso `CONFIGURE-AND-OPEN.command`.
- Preset opcional DDJ-FLX6 para VIEW, SOURCE, BROWSE, BACK y LOAD 1/2, con
  guía inglesa. No sustituye el mapping completo del controlador.

## 1.0.0 — 2026-09-22

Primera versión estable pública de NauticMixxx.

### Incluye

- Identidad completa NauticMixxx: nombre de aplicación, icono, arranque y logo.
- Interfaz de dos decks, PERFORMANCE/BROWSE/STATUS y escalado proporcional.
- Mapping Hercules DJControl Inpulse 500 con ocho Hot Cues a color.
- Lectura de USB rekordbox y navegación sin ratón.
- Beat grid, waveforms, loops, BPM MASTER, Quantize y Sound Color FX.
- Corrección del cierre al volver a seleccionar el mismo USB desde ASSISTANT.
- Seis correcciones del mapping Inpulse 500: SLIP, Sound Color FX, LOOP IN largo,
  LED SYNC, rango de tempo y MASTER TEMPO por deck.
- Nueve parches reproducibles sobre Mixxx 2.5.6.
- Paquetes, manifiesto, checksums y auditoría de release.

### Plataformas

- macOS 11 o posterior, Apple Silicon: binario probado localmente.
- Windows 10 1809 o posterior, x64: receta CI disponible; el binario debe
  construirse y validarse en GitHub Actions antes de adjuntarlo al release.
