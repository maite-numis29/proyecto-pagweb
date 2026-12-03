/* ============================================================
   FUNCIONES DEL CARRITO (localStorage + DOM)
   ============================================================ */

function obtenerCarrito() {
  const carritoGuardado = localStorage.getItem("carrito");
  if (carritoGuardado === null) {
    return [];
  }
  return JSON.parse(carritoGuardado);
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
  renderizarCarrito();
}

function agregarProducto(id) {
  const carrito = obtenerCarrito();
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const itemEnCarrito = carrito.find((item) => item.id === id);

  if (itemEnCarrito) {
    itemEnCarrito.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: Number(producto.precio),
      cantidad: 1
    });
  }

  guardarCarrito(carrito);

  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Agregaste: " + producto.nombre,
      showConfirmButton: false,
      timer: 1500
    });
  }
}

function cambiarCantidad(id, delta) {
  const carrito = obtenerCarrito();
  const item = carrito.find((prod) => prod.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarProducto(id);
    return;
  }

  guardarCarrito(carrito);
}

function eliminarProducto(id) {
  const carrito = obtenerCarrito();
  const carritoNuevo = carrito.filter((item) => item.id !== id);
  guardarCarrito(carritoNuevo);
}

function vaciarCarrito() {
  guardarCarrito([]);
}

function calcularTotal() {
  const carrito = obtenerCarrito();
  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    total += Number(carrito[i].precio) * Number(carrito[i].cantidad);
  }

  return total;
}

function contarProductos() {
  const carrito = obtenerCarrito();
  let cantidad = 0;

  for (let i = 0; i < carrito.length; i++) {
    cantidad += Number(carrito[i].cantidad);
  }

  return cantidad;
}

function actualizarContador() {
  const contador = document.getElementById("contador-carrito");
  if (!contador) return;
  contador.textContent = contarProductos();
}

function formatearPrecio(numero) {
  return "$" + Number(numero || 0).toLocaleString("es-AR");
}

function renderizarCarrito() {
  const lista = document.querySelector(".carrito-lista");
  const totalEl = document.querySelector(".carrito-total");
  if (!lista || !totalEl) return;

  const carrito = obtenerCarrito();
  lista.innerHTML = "";

  if (carrito.length === 0) {
    lista.innerHTML = `<li class="carrito-item"><span>Tu carrito está vacío.</span></li>`;
    totalEl.textContent = "Total: $0";
    return;
  }

  carrito.forEach((item) => {
    const subtotal = Number(item.precio) * Number(item.cantidad);
    const li = document.createElement("li");
    li.className = "carrito-item";
    li.innerHTML = `
      <div class="carrito-detalle">
        <strong>${item.nombre}</strong>
        <span>${formatearPrecio(item.precio)} c/u</span>
      </div>
      <div class="carrito-controles">
        <button type="button" class="btn-secundario btn-menos" aria-label="Restar unidad">-</button>
        <span>${item.cantidad}</span>
        <button type="button" class="btn-secundario btn-mas" aria-label="Sumar unidad">+</button>
        <span class="carrito-subtotal">${formatearPrecio(subtotal)}</span>
        <button type="button" class="btn-secundario btn-quitar" aria-label="Eliminar producto">✕</button>
      </div>
    `;

    li.querySelector(".btn-menos").addEventListener("click", () => cambiarCantidad(item.id, -1));
    li.querySelector(".btn-mas").addEventListener("click", () => cambiarCantidad(item.id, 1));
    li.querySelector(".btn-quitar").addEventListener("click", () => eliminarProducto(item.id));

    lista.appendChild(li);
  });

  totalEl.textContent = `Total: ${formatearPrecio(calcularTotal())}`;
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  renderizarCarrito();

  const btnVaciar = document.getElementById("vaciar-carrito") || document.querySelector(".carrito-acciones .btn-secundario");
  if (btnVaciar) {
    btnVaciar.addEventListener("click", vaciarCarrito);
  }
});
