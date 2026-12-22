# Stylo Gold Barber — Solicitud de turnos

SPA de React + Vite 7 + Tailwind CSS 4 para solicitar turnos de barbería mediante WhatsApp. La confirmación del turno es **manual**: la aplicación solo abre WhatsApp con un mensaje prellenado dirigido al barbero elegido. No envía mensajes automáticamente ni confirma reservas.

## Requisitos

- Node.js `^20.19.0` o `>=22.12.0`
- npm

## Uso local

```bash
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

- URL local: `http://127.0.0.1:5173/`
- El servidor queda bindeado solo a `127.0.0.1` (no expuesto a la red).
- Para detenerlo: `Ctrl+C` en la terminal o `kill -- -$(cat /tmp/opencode/stylo-gold-dev.pid)` si se inició con el PID guardado.

## Scripts

- `npm run dev`: servidor de desarrollo Vite.
- `npm run lint`: ESLint.
- `npm run build`: build de producción en `dist/`.
- `npm run preview`: previsualización local del build.

## Estructura funcional

### Inicio: solo las cards de barberos

La pantalla inicial muestra únicamente:

1. Las **dos cards de barberos** con su fotografía (Luka Yegros y Alejo Torrilla).
2. Ubicación, Instagram y footer institucional.

No se muestra una lista de precios en el inicio para evitar redundancia: los servicios y valores se eligen dentro del flujo de reserva del barbero seleccionado.

Al tocar la card de un barbero se abre el flujo con ese barbero ya elegido y se muestran los servicios, precios, calendario y horarios.

### Servicios y precios

`src/config/barbers.js` define `SERVICE_CATEGORIES`:

1. **Cortes y combinaciones**
   - Corte fade — `$12.000`
   - Corte clásico — `$12.000`
   - Corte + barba — `$14.000`
   - Corte + ceja — `$13.000`
   - Corte completo — `$15.000`
2. **Perfilados**
   - Perfilado de barba — `$3.000`
   - Perfilado de ceja — `$2.000`

Dentro del flujo de reserva, los servicios se muestran agrupados en esas dos categorías. Al elegir uno se selecciona su precio, que se actualiza en el resumen y en el mensaje de WhatsApp.

### Barberos y WhatsApp

| Barbero | Teléfono | WhatsApp |
| --- | --- | --- |
| Luka Yegros | 3854854608 | https://wa.me/5493854854608 |
| Alejo Torrilla | 3855853097 | https://wa.me/5493855853097 |

Cada barbero tiene su propia configuración `schedule` y su disponibilidad se calcula de forma independiente. Elegir o solicitar un turno con un barbero no bloquea los horarios del otro.

### Fotografías

Las fotografías reales están cargadas en:

- `public/images/barberos/luka-yegros.jpg` → Luka Yegros
- `public/images/barberos/alejo-torrilla.jpg` → Alejo Torrilla

Ambas están en proporción **4:5** (800 × 1000 px), JPG optimizado. Si un archivo no existe o falla la carga, la interfaz muestra automáticamente un placeholder elegante con las iniciales y el nombre. Las rutas web son `/images/barberos/luka-yegros.jpg` y `/images/barberos/alejo-torrilla.jpg`.

### Favicon

El favicon oficial de Stylo Gold Barber se sirve desde:

- `public/favicon.ico` (16, 32, 48 y 64 px)
- `public/favicon-32x32.png`
- `public/favicon-512x512.png`
- `public/apple-touch-icon.png` (180 px)

`index.html` referencia estos archivos con rutas relativas, versionado `?v=stylogold-2` para evitar caché vieja del navegador, en lugar del favicon genérico de Vite. El mismo logo oficial se muestra en el header de la aplicación.

El proyecto usa `base: './'` en `vite.config.js` y rutas relativas para recursos públicos, de modo que el build funcione tanto en la raíz de un dominio como en un subdirectorio (por ejemplo GitHub Pages).

### Ubicación e Instagram

- Dirección: Rene Dr, Av. Dr. René Favaloro 5725, Santiago del Estero, G4200, Argentina.
- Google Maps / botón «Cómo llegar»: https://maps.google.com/maps/search/Stylo%20Gold%20Barber/@-27.84736962,-64.26327783,17z?hl=es
- Instagram: https://www.instagram.com/stylogold.barbersh/ (`@Stylogold.barbersh`)

## Configuración de turnos

- `src/config/schedule.js`: duración global de turnos (45 min de atención + 15 min de limpieza = 60 min, intervalo de 60 min), días laborables, jornadas, descansos, días no laborables y límite del calendario (`2028-12-31`).
- `src/config/barbers.js`: categorías de servicios, precios, barberos, datos del local y rutas de fotografías.

Los horarios de referencia son los existentes: mañana `09:00` a `14:00` y tarde `17:30` a `23:00`. Los turnos se generan dinámicamente cada 60 minutos y no exceden el cierre incluyendo la limpieza. Para el día actual se ocultan los horarios que ya pasaron.

## Flujo de la solicitud

1. Elegir barbero en una de las dos cards principales.
2. Elegir servicio y precio dentro del flujo de reserva.
3. Elegir fecha en el calendario (desde hoy hasta el 31/12/2028, fechas locales).
4. Elegir un horario habilitado del barbero seleccionado.
5. Ingresar el nombre.
6. Revisar el resumen, abrir WhatsApp con el mensaje prellenado y enviarlo manualmente.
7. Esperar la confirmación del barbero por WhatsApp.

El mensaje incluye cliente, barbero, servicio, precio, fecha completa con año, hora de inicio, hora de fin de atención y una solicitud explícita de confirmación.

Si WhatsApp no se abre, el resumen ofrece un enlace alternativo y la opción de copiar el mensaje.

## Alcance y limitaciones actuales

- No hay backend ni base de datos: no se almacenan reservas ni se impide automáticamente que dos clientes soliciten el mismo horario. La confirmación y el control de duplicados dependen del barbero por WhatsApp.
- La disponibilidad mostrada es orientativa y se calcula a partir de la configuración de cada barbero; no refleja turnos ya confirmados en tiempo real.
- No se incluye React Native ni panel administrativo.
- Los feriados y días no laborables están vacíos en la configuración hasta que el negocio los confirme.
- Las fotografías cargadas se pueden reemplazar manteniendo los mismos nombres y proporción 4:5.
- No se agregaron dependencias nuevas.
