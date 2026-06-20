let productosCarrito =
  JSON.parse(localStorage.getItem("productos-carrito"))

const contenedorCarrito = document.getElementById("contenedor-carrito");
console.log(contenedorCarrito);


function cargarCarrito() {
  contenedorCarrito.innerHTML = "";

  if (productosCarrito.length === 0) {
    const p = document.createElement("p");

    p.classList.add("carrito-vacio");
    p.innerText =
      "Tu carrito está vacío, vuelve a la tienda para seguir comprando";

    contenedorCarrito.append(p);

    return;
  }

  productosCarrito.forEach((producto) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <div class="carrito-producto">
        <img
          class="carrito-producto-imagen"
          src="${producto.imagen}"
          alt="${producto.titulo}"
        />

        <div class="carrito-producto-titulo">
          <small>Título</small>
          <h3>${producto.titulo}</h3>
        </div>

        <div class="carrito-producto-cantidad">
          <small>Cantidad</small>
          <p>${producto.cantidad}</p>
        </div>

        <div class="carrito-producto-precio">
          <small>Precio</small>
          <p>$${producto.precio}</p>
        </div>

        <div class="carrito-producto-subtotal">
          <small>Subtotal</small>
          <p>$${producto.precio * producto.cantidad}</p>
        </div>

        <button
          class="carrito-producto-eliminar"
          id="${producto.id}"
        >
          ❌
        </button>
      </div>
    `;

    contenedorCarrito.append(div);
  });

  agregarAccionesCarrito();
  actualizarBtnEliminar();
}

function calcularTotal() {
  return productosCarrito.reduce((acc, producto) => {
    return acc + producto.precio * producto.cantidad;
  }, 0);
}

function agregarAccionesCarrito() {
  const total = calcularTotal();

  const acciones = document.createElement("div");

  acciones.classList.add("carrito-acciones-container");

  acciones.innerHTML = `
    <div class="carrito-acciones">
      <div class="carrito-acciones-izquierda">
        <button
          class="carrito-acciones-vaciar"
          id="vaciar-carrito"
        >
          Vaciar carrito
        </button>
      </div>

      <div class="carrito-acciones-derecha">
        <div class="carrito-acciones-total">
          <p>Total</p>
          <p id="total">$${total}</p>
        </div>

        <button class="carrito-acciones-comprar">
          Comprar ahora
        </button>
      </div>
    </div>
  `;

  contenedorCarrito.append(acciones);

  document
    .getElementById("vaciar-carrito")
    .addEventListener("click", vaciarCarrito);
}

function actualizarBtnEliminar() {
  const botonesEliminar = document.querySelectorAll(
    ".carrito-producto-eliminar",
  );

  botonesEliminar.forEach((boton) => {
    boton.addEventListener("click", eliminarProducto);
  });
}

function eliminarProducto(e) {
  const id = e.currentTarget.id;

  const index = productosCarrito.findIndex(
    (producto) => String(producto.id) === id,
  );

  if (index !== -1) {
    productosCarrito.splice(index, 1);

    localStorage.setItem("productos-carrito", JSON.stringify(productosCarrito));

    cargarCarrito();
  }
}

function vaciarCarrito() {
  productosCarrito = [];

  localStorage.removeItem("productos-carrito");

  cargarCarrito();
}

cargarCarrito();
