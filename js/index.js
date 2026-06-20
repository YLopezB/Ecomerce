let productos = [];

fetch("./js/productos.json")
  .then((response) => response.json())
  .then((data) => {
    productos = data;
    cargarProductos(productos);
  });

const contenedorProductos = document.getElementById(
  "contenedor-productos"
);

const botonesCategorias = document.querySelectorAll(
  ".boton-categoria"
);

const tituloPrincipal = document.getElementById(
  "titulo-principal"
);

const totalCarrito = document.getElementById(
  "total-carrito"
);

let productosCarrito =
  JSON.parse(localStorage.getItem("productos-carrito")) || [];

actualizarNumeroCarrito();

function cargarProductos(data) {
  contenedorProductos.innerHTML = "";

  data.forEach((producto) => {
    const div = document.createElement("div");

    div.classList.add("producto");

    div.innerHTML = `
      <img
        class="producto-imagen"
        src="${producto.imagen}"
        alt="${producto.titulo}"
      >

      <div class="producto-detalles">
        <h3 class="producto-titulo">
          ${producto.titulo}
        </h3>

        <p class="producto-precio">
          $${producto.precio}
        </p>

        <button
          class="btn-agregar"
          id="${producto.id}"
        >
          Agregar
        </button>
      </div>
    `;

    contenedorProductos.append(div);
  });

  actualizarBotonesAgregar();
}

botonesCategorias.forEach((boton) => {
  boton.addEventListener("click", (e) => {
    botonesCategorias.forEach((boton) =>
      boton.classList.remove("active")
    );

    e.currentTarget.classList.add("active");

    mostrarProductos(e.currentTarget.id);
  });
});

function mostrarProductos(id) {
  const esTodos = id === "todos";

  tituloPrincipal.innerText = esTodos
    ? "Todos los productos"
    : id;

  const productosSeleccionados = esTodos
    ? productos
    : productos.filter(
        (producto) =>
          producto.categoria.id === id
      );

  cargarProductos(productosSeleccionados);
}

function actualizarBotonesAgregar() {
  const botonesAgregar =
    document.querySelectorAll(".btn-agregar");

  botonesAgregar.forEach((boton) => {
    boton.addEventListener(
      "click",
      agregarAlCarrito
    );
  });
}

function agregarAlCarrito(e) {
  const id = e.currentTarget.id;

  const productoAgregado = productos.find(
    (producto) => String(producto.id) === id
  );

  const productoExistente =
    productosCarrito.find(
      (producto) =>
        String(producto.id) === id
    );

  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    productosCarrito.push({
      ...productoAgregado,
      cantidad: 1,
    });
  }

  localStorage.setItem(
    "productos-carrito",
    JSON.stringify(productosCarrito)
  );

  actualizarNumeroCarrito();

  console.log(productosCarrito);
}

function actualizarNumeroCarrito() {
  const cantidadTotal =
    productosCarrito.reduce(
      (acc, producto) =>
        acc + producto.cantidad,
      0
    );

  totalCarrito.innerText = cantidadTotal;
}
