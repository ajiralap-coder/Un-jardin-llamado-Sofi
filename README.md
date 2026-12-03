# Un jardín llamado Sofi 🌷

Experiencia web romántica e interactiva creada con HTML, CSS y JavaScript vanilla.

## Cómo abrirlo

1. Descargá y descomprimí `un-jardin-llamado-sofi.zip`.
2. Abrí la carpeta `un-jardin-llamado-sofi` en Visual Studio Code.
3. Abrí `index.html` en el navegador. También podés usar la extensión **Live Server** de VS Code y elegir **Open with Live Server**.
4. Para compartirlo, subí la carpeta completa a un hosting estático (por ejemplo, GitHub Pages o Netlify). No compartas solamente el archivo HTML: necesita las carpetas `css` y `js`.

## Estructura

- `index.html`: contenido y estructura de la experiencia.
- `css/style.css`: diseño visual.
- `css/animations.css`: animaciones y respeto por `prefers-reduced-motion`.
- `css/responsive.css`: adaptación a celulares y tabletas.
- `js/data.js`: recuerdos y textos seleccionados de los chats exportados.
- `js/garden.js`: creación de los tulipanes interactivos.
- `js/letter.js`: apertura de la carta final.
- `js/main.js`: navegación, tarjetas, ventanas y pétalos.

## Personalización rápida

- Cambiá la dedicatoria final en `index.html`, dentro de `#letterBody`.
- Cambiá los textos de las tarjetas y los mensajes de los tulipanes en `js/data.js`.
- Cambiá colores y tipografías al principio de `css/style.css`, en `:root`.
- Las tipografías web se cargan desde Google Fonts. Si no hay conexión, se usan alternativas locales del sistema.

## Notas

- No requiere instalaciones, frameworks, servidores propios ni claves API.
- No reproduce música automáticamente. Si querés agregar una canción, asegurate de tener derecho a usar el archivo y agregá un control de reproducción explícito.
- Las imágenes y audios omitidos de las exportaciones de WhatsApp no se reconstruyeron ni se usaron como fuente.
- La web está pensada para abrirse tanto en computadora como en celular.
