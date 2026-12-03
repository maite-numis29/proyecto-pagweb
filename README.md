# 🌿 Vivero Marino - Tienda Online

Sitio web e-commerce responsivo para **Vivero Marino**, especializado en la venta de plantas, macetas, sustratos, abonos y herramientas de jardinería. Proyecto desarrollado como entrega integradora para el curso de Desarrollo Web de **TalentoTech**.

🔗 **Demo en vivo:** [https://maite-numis29.github.io/proyecto-pagweb/](https://maite-numis29.github.io/proyecto-pagweb/) 

---

## 📸 Vista Previa

![Vista Previa de Vivero Marino](Vivero-Marino/maite-github.jpeg)

---

## 🚀 Características del Proyecto

- **Encabezado y Navegación:**
  - Logo de la marca, barra de búsqueda y menú de navegación principal.
  - Ícono de carrito en el header con **contador dinámico** en tiempo real de unidades agregadas.

- **Sección Hero / Banner Promocional:**
  - Banner de bienvenida con imagen de fondo responsiva y botón de llamada a la acción (*CTA*) hacia el catálogo.

- **Categorías Destacadas (Grid Editorial):**
  - Tres tarjetas promocionales (*Recomendadas del vivero*, *Plantas de estación* y *Novedades*) maquetadas con CSS Grid y paleta pastel.

- **Catálogo Dinámico de Productos:**
  - Renderizado dinámico mediante JavaScript (`producto.js` + `index.js`) en una grilla responsiva (*Flexbox*).
  - Tarjetas con categoría, imagen, título, descripción, precio formateado en pesos argentinos y botón **"Agregar al carrito"**.

- **Carrito de Compras Dinámico (`localStorage`):**
  - Persistencia del estado del carrito en `localStorage` para conservar los productos al recargar o cambiar de página.
  - Edición de cantidades (`+` / `-`), eliminación individual de productos, botón para **vaciar carrito** y cálculo automático de subtotales y total general.
  - Notificaciones visuales al agregar productos y al confirmar operaciones mediante **SweetAlert2**.

- **Página de Finalización de Compra (`finalizar.html`):**
  - Resumen del pedido sincronizado con `localStorage`.
  - Formulario de confirmación de compra con validación de datos y alerta de compra exitosa.

- **Reseñas de Clientes:**
  - Grilla responsiva (*CSS Grid*) con valoraciones con estrellas y testimonios de clientes.

- **Ubicación y Contacto:**
  - Información del local en Francisco Álvarez, Moreno (Zona Oeste, Buenos Aires) y enlaces directos a redes sociales y WhatsApp.
  - Mapa interactivo integrado mediante Google Maps (`iframe`).
  - Formulario de contacto conectado a **Formspree** con validación en tiempo real en el DOM (campos obligatorios y formato de correo).

- **Pie de Página (Footer):**
  - Estructura en columnas con información de la tienda, datos de contacto e íconos de redes sociales.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5:** Maquetación semántica y accesible.
- **CSS3:** Diseño responsivo con Media Queries, Flexbox y CSS Grid.
- **JavaScript (ES6+):** Manipulación del DOM, renderizado dinámico de catálogo, gestión de estado con `localStorage` y validación de formularios.
- **SweetAlert2:** Alertas interactivas y notificaciones *toast*.
- **Font Awesome (v6.5.2):** Iconografía para navegación, estrellas, carrito y redes sociales.
- **Formspree:** Procesamiento del formulario de contacto.
- **Git & GitHub Pages:** Control de versiones y despliegue en la nube.

---

## 📁 Estructura del Repositorio

```text
vivero-marino/
├── css/
│   └── style.css          # Hoja de estilos principal y media queries
├── js/
│   ├── producto.js        # Base de datos del catálogo de productos
│   ├── carrito.js         # Lógica del carrito, contador y localStorage
│   ├── index.js           # Renderizado de productos y validación del formulario
│   └── finalizar.js       # Lógica de resumen y confirmación en finalizar.html
├── Vivero-Marino/         # Imágenes de productos, logo y banner
├── index.html             # Página principal de la tienda
├── finalizar.html         # Página de finalización de compra
└── README.md              # Documentación del proyecto