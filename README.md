# Bright Dental — Comayagua

Sitio web de una sola página para la clínica **Bright Dental** en Comayagua,
Honduras. Es un sitio estático (HTML/CSS/JS puro, sin frameworks ni build
step), listo para desplegar directamente en Vercel.

## Estructura del proyecto

```
.
├── index.html            # Todo el contenido y las secciones del sitio
├── css/
│   └── styles.css        # Estilos
├── js/
│   └── main.js           # Animaciones al hacer scroll + carga de fotos
├── images/
│   ├── README.md         # Checklist de fotos necesarias y cómo subirlas
│   └── favicon.svg        # Ícono del sitio (ya incluido)
└── README.md
```

## Desplegar en Vercel

No requiere build ni configuración especial:

1. En [vercel.com](https://vercel.com), click **"Add New… → Project"**.
2. Importa el repositorio de GitHub: `stellier7/brightDental-dentist`.
3. Framework Preset: **Other** (o "Static") — Vercel lo detecta solo.
   Deja "Build Command" y "Output Directory" vacíos/predeterminados.
4. Click **Deploy**.

Cada vez que se suba un cambio (una foto nueva, un texto corregido, etc.) a
la rama principal, Vercel vuelve a publicar el sitio automáticamente.

## Qué falta antes de publicar (contenido real)

El sitio ya está armado con el diseño final, pero usa **contenido de
muestra** en varios lugares. Esto es lo que se necesita de la clínica para
dejarlo 100% real:

### 1. Fotos (ver `images/README.md` para nombres de archivo exactos)
- 4 fotos del local: recepción/sala de espera, consultorio/equipo, fachada,
  instrumental/higiene.
- 1 foto de cada dentista (2 dentistas) + 1 foto del asistente o resto del
  equipo — headshots cuadrados, se muestran en marco circular.
- 1 imagen para compartir en redes sociales (og:image), 1200×630px.
- Logo de marca real, si tienen uno (el sitio ya trae un ícono simple de
  arco/sonrisa como placeholder en el logo y favicon).

### 2. Información del equipo (sección "Equipo")
- Nombre completo de cada dentista.
- Especialidad de cada uno (ej. odontología general, ortodoncia, etc.).
- Una frase corta de experiencia/formación por persona.
- Nombre y rol del asistente/tercera persona del equipo.

### 3. Confirmar datos de contacto
- Teléfono / WhatsApp: el sitio usa `(504) 3249-6100` — confirmar si es el
  número correcto de la clínica (aparece en 4 lugares: nav, hero, sección
  de contacto y CTA final, más el botón flotante de WhatsApp).
- Dirección exacta y horario (actualmente: Lun–Sáb 7:00 AM–6:00 PM, cerrado
  domingo, "una cuadra antes de Clínica Montes, Comayagua").
- Verificar que el pin del mapa (sección "Visítanos") caiga exacto sobre el
  local — si no, se puede ajustar buscando la dirección en Google Maps y
  copiando el link de "Compartir → Insertar un mapa".

### 4. Servicios y precios (sección "Servicios")
- Confirmar el catálogo real de tratamientos (actualmente: limpieza dental,
  blanqueamiento, extracciones, urgencias — son ejemplos).
- Indicar si se quieren mostrar precios o rangos de precio.

### 5. Reseñas (sección "Opiniones")
- Las 3 reseñas actuales son genéricas/de ejemplo. Se pueden reemplazar con
  citas reales de Google Reviews (con el nombre del paciente, si autorizan
  que se use).

### 6. Antes de publicar de forma definitiva
- Quitar la etiqueta flotante "Diseño de muestra — Bright Dental" en
  `index.html` (buscar `placeholder-badge`).
- Quitar el texto `[[ PLACEHOLDER ]]` de las secciones "Nuestro espacio" y
  "Equipo" una vez confirmado el contenido real.

## Cómo agregar el contenido

- **Fotos**: seguir `images/README.md` — subirlas directo por GitHub
  (repositorio: **https://github.com/stellier7/brightDental-dentist**,
  carpeta `images/`, botón "Add file → Upload files") con el nombre de
  archivo exacto indicado. Se muestran automáticamente, sin editar código.
- **Textos** (nombres del equipo, servicios, horarios, teléfono): se pueden
  editar directamente en `index.html` desde GitHub (ícono de lápiz al ver el
  archivo) o pedirle al desarrollador que los actualice.

## Ver el sitio localmente (opcional)

No es necesario para publicar en Vercel, pero si se quiere previsualizar
antes de subir cambios, basta con abrir `index.html` en el navegador, o
correr un servidor estático simple, por ejemplo:

```bash
npx serve .
```
