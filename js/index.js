function mostrarProductos() {
  const grilla = document.getElementById("grilla-productos");
  if (!grilla) return;

  grilla.innerHTML = "";

  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];
    grilla.innerHTML += `
      <article class="card">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <div class="card-info">
          <span class="categoria">${producto.categoria}</span>
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <span class="precio">${formatearPrecio(producto.precio)}</span>
          <button type="button" onclick="agregarProducto(${producto.id})">
            <i class="fa-solid fa-cart-plus"></i> Agregar al carrito
          </button>
        </div>
      </article>
    `;
  }
}

function configurarValidacionFormulario() {
  const form = document.querySelector(".formulario-contacto");
  if (!form) return;

  const nombreInput = form.querySelector("#nombre");
  const emailInput = form.querySelector("#email");
  const mensajeInput = form.querySelector("#mensaje");

  let mensajeEstado = form.querySelector("#mensaje-form");
  if (!mensajeEstado) {
    mensajeEstado = document.createElement("p");
    mensajeEstado.id = "mensaje-form";
    form.appendChild(mensajeEstado);
  }

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    const nombre = nombreInput ? nombreInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const mensaje = mensajeInput ? mensajeInput.value.trim() : "";

    if (!nombre) {
      e.preventDefault();
      mensajeEstado.textContent = "Completá tu nombre antes de enviar.";
      nombreInput?.focus();
      return;
    }

    if (!email || !emailValido.test(email)) {
      e.preventDefault();
      mensajeEstado.textContent = "Ingresá un correo electrónico válido.";
      emailInput?.focus();
      return;
    }

    if (!mensaje) {
      e.preventDefault();
      mensajeEstado.textContent = "Escribí tu mensaje antes de enviar.";
      mensajeInput?.focus();
      return;
    }

    mensajeEstado.textContent = "Enviando mensaje...";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarProductos();
  configurarValidacionFormulario();
});