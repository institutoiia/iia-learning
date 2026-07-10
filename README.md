# IIA Learning — Sitio Web

Sitio web estático de captación de prospectos para **IIA Learning**, academia virtual de idiomas (Inglés, Portugués, Francés, Coreano y Lengua de Señas).

Construido con **HTML5 + CSS3 + JavaScript Vanilla + Tailwind CSS (vía CDN)**. No requiere proceso de build ni instalación de dependencias: es 100% estático y compatible con Netlify desde el primer despliegue.

---

## 1. Estructura del proyecto

```
/
├── index.html                     Home
├── ingles/index.html              Página del curso de Inglés
├── portugues/index.html           Página del curso de Portugués
├── frances/index.html             Página del curso de Francés
├── coreano/index.html             Página del curso de Coreano
├── lengua-de-senas/index.html     Página del curso de Lengua de Señas
├── evaluacion-gratuita/index.html Formulario de evaluación gratuita (Netlify Forms)
├── assets/
│   ├── css/styles.css             Estilos complementarios a Tailwind
│   ├── js/main.js                 Menú, dropdown, FAQ, quiz, formulario
│   └── images/                    Logo, favicon e imagen Open Graph
├── netlify.toml                   Configuración de despliegue y cabeceras
├── robots.txt
├── sitemap.xml
└── README.md
```

Cada carpeta de idioma contiene un `index.html`, por lo que las URLs finales quedan limpias: `iialearning.com/ingles/`, `iialearning.com/portugues/`, etc.

---

## 2. Cómo subir el proyecto a GitHub

1. Crea un repositorio nuevo y vacío en GitHub (sin README, sin `.gitignore`, sin licencia, para evitar conflictos).
2. Desde la carpeta del proyecto en tu computador, ejecuta:

```
git init
git add .
git commit -m "Primer commit: sitio web IIA Learning"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

3. Reemplaza `TU-USUARIO/TU-REPOSITORIO` por la ruta real de tu repositorio.

---

## 3. Cómo desplegar en Netlify

**Opción A — Conectando el repositorio (recomendada):**

1. Entra a [app.netlify.com](https://app.netlify.com) e inicia sesión.
2. Haz clic en **"Add new site" → "Import an existing project"**.
3. Elige GitHub y autoriza el acceso, luego selecciona el repositorio que subiste.
4. En la configuración de build:
   - **Build command:** dejar vacío (no aplica, el sitio es estático).
   - **Publish directory:** `.` (la raíz del proyecto).
5. Haz clic en **"Deploy site"**. El archivo `netlify.toml` incluido ya define `publish = "."`, por lo que Netlify detectará la configuración automáticamente.

**Opción B — Arrastrar y soltar:**

1. En el dashboard de Netlify, ve a **"Sites"**.
2. Arrastra la carpeta completa del proyecto al área de despliegue manual ("drag and drop").
3. Netlify publicará el sitio en segundos con una URL tipo `nombre-aleatorio.netlify.app`.

> Nota: la Opción A es preferible porque cada `git push` vuelve a desplegar el sitio automáticamente.

---

## 4. Cómo conectar el dominio iialearning.com

1. Dentro del sitio ya desplegado en Netlify, ve a **"Domain settings" → "Add a domain"**.
2. Escribe `iialearning.com` y confirma.
3. Netlify te mostrará los registros DNS que debes configurar en el proveedor donde compraste el dominio (GoDaddy, Namecheap, etc.). Generalmente son:
   - Un registro **A** apuntando a la IP de balanceo de Netlify (Netlify te la muestra en pantalla), o
   - Puedes usar los **DNS de Netlify** (Netlify DNS) delegando los nameservers del dominio, lo cual simplifica el HTTPS automático.
4. Espera la propagación DNS (puede tardar desde minutos hasta 24-48 horas).
5. Netlify emitirá automáticamente un certificado SSL/TLS gratuito (Let's Encrypt) una vez el dominio apunte correctamente. Verifica que **"HTTPS"** quede activo en "Domain settings".
6. Decide si `iialearning.com` (dominio raíz) o `www.iialearning.com` será tu dominio principal, y Netlify configurará la redirección automática del otro hacia este.

Todo el sitio (meta etiquetas, `sitemap.xml`, `robots.txt`, Open Graph) ya está preparado usando `https://iialearning.com` como dominio canónico. Si finalmente usas `www.iialearning.com` como principal, reemplaza `https://iialearning.com` por `https://www.iialearning.com` en esos archivos.

---

## 5. Cómo funciona y cómo configurar Netlify Forms

El formulario de `/evaluacion-gratuita/` ya está configurado para **Netlify Forms**, sin necesidad de backend propio:

- El `<form>` tiene los atributos `name="evaluacion"` y `data-netlify="true"`.
- Incluye un campo oculto `form-name` y un campo "honeypot" (`bot-field`) para filtrar spam automáticamente.
- `assets/js/main.js` intercepta el envío, valida los campos obligatorios y hace un `fetch()` al servidor de Netlify (patrón oficial de envío por AJAX), mostrando un mensaje de éxito sin recargar la página.

**Pasos para activarlo (automático la primera vez que despliegas):**

1. Al hacer el primer deploy, Netlify escanea el HTML y detecta automáticamente el formulario `evaluacion`. No requiere configuración adicional.
2. Ve a tu sitio en Netlify → pestaña **"Forms"**. Ahí verás el formulario `evaluacion` y todas las respuestas recibidas.
3. Para recibir un correo cada vez que alguien complete el formulario: **"Forms" → "Settings and usage" → "Form notifications" → "Add notification" → "Email notification"**, y escribe el correo de la persona encargada de dar seguimiento a los prospectos.
4. Opcionalmente, puedes integrar Slack, Zapier o Webhooks desde esa misma sección para enviar los leads a un CRM.

Si en algún momento el formulario deja de aparecer en la pestaña "Forms" después de un cambio, revisa que el atributo `data-netlify="true"` y el input oculto `form-name` sigan presentes en el HTML: Netlify los necesita para "descubrir" el formulario en cada deploy.

---

## 6. Botón de WhatsApp: dónde poner el número real

El número de WhatsApp se configura en **un único lugar** para todo el sitio (botón flotante en todas las páginas + enlace en el pie de página):

Archivo: `assets/js/main.js`, al comienzo del archivo:

```
const WHATSAPP_NUMBER = '10000000000';
const WHATSAPP_MESSAGE = 'Hola IIA Learning, quiero más información sobre sus cursos de idiomas.';
```

Reemplaza `WHATSAPP_NUMBER` por el número oficial de IIA Learning en formato internacional, **sin** signos `+`, espacios ni guiones (por ejemplo, Colombia: `573001234567`, México: `525512345678`). Puedes también editar `WHATSAPP_MESSAGE` con el mensaje predeterminado que quieres que le llegue al asesor.

---

## 7. Cómo modificar textos e imágenes

**Textos:** todos los textos están directamente en los archivos `.html` (no hay CMS ni base de datos). Abre el archivo de la página que quieras editar y modifica el texto entre las etiquetas HTML correspondientes (por ejemplo `<h1>...</h1>` para títulos, `<p>...</p>` para párrafos). Como el header y footer se repiten en cada página, si cambias un texto del menú o del pie de página, recuerda replicarlo en los demás archivos `index.html` para mantener la consistencia.

**Colores de marca:** cada página define la paleta dentro de la etiqueta `<script>tailwind.config = {...}</script>` en el `<head>`. Ahí están `primary` (#001e61) y `accent` (#f5d93f). Si cambias estos valores, actualiza también las variables CSS equivalentes en `assets/css/styles.css` (sección `:root`) para que el scrollbar y las animaciones seas consistentes con la nueva paleta.

**Logo y favicon:** están en `assets/images/logo.svg` y `assets/images/favicon.svg`. Al ser archivos SVG, puedes editarlos con un editor de texto o abrirlos en Figma/Illustrator/Inkscape para modificarlos.

**Imagen para redes sociales (Open Graph):** las etiquetas `og:image` de todas las páginas apuntan a `/assets/images/og-image.jpg`, un archivo que **debes agregar tú** (recomendado 1200×630 px, formato JPG o PNG, menor a 1MB) con una imagen representativa de IIA Learning. Mientras ese archivo no exista, las vistas previas al compartir el sitio en redes sociales o WhatsApp no mostrarán imagen.

**Testimonios y estadísticas:** los testimonios del Home y las cifras del hero ("+1,000 estudiantes", "4.9/5", etc.) son contenido ilustrativo de ejemplo. Reemplázalos por testimonios y cifras reales de IIA Learning antes de lanzar el sitio a producción.

**Redes sociales y correo de contacto:** en el pie de página de cada archivo `.html` busca los comentarios `<!-- TODO: ... -->` junto a los íconos de redes sociales y el correo `contacto@iialearning.com`; reemplázalos por los enlaces y el correo reales de IIA Learning.

**Preguntas del test gratuito:** cada página de idioma incluye, al final del archivo, un bloque `<script>` con las preguntas del quiz (`IIALearning.initQuiz({...})`). Puedes editar el texto de las preguntas, las opciones y los mensajes de resultado directamente ahí.

---

## 8. Desarrollo local

Al no requerir build, puedes previsualizar el sitio abriendo directamente `index.html` en el navegador, aunque se recomienda servirlo con un servidor local para que las rutas absolutas (`/assets/...`) funcionen igual que en producción. Con Python instalado, por ejemplo:

```
python3 -m http.server 8000
```

Y luego abre `http://localhost:8000` en tu navegador.

---

## 9. Resumen técnico

- **Tailwind CSS** se carga vía CDN (`cdn.tailwindcss.com`) en cada página, con una configuración de tema (`tailwind.config`) que define los colores de marca, tipografías y variantes usadas en todo el sitio.
- **Tipografías:** Poppins (títulos) e Inter (texto), cargadas desde Google Fonts.
- **JavaScript vanilla** (`assets/js/main.js`) controla: menú móvil, dropdown de idiomas, acordeón de preguntas frecuentes, animaciones al hacer scroll, botón de WhatsApp, el motor de test/quiz reutilizable en las 5 páginas de idiomas, y el envío del formulario de evaluación gratuita.
- **Sin backend:** todo el test de nivel se calcula en el navegador; el formulario se procesa por Netlify Forms.
