
document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("donas-container");

  const categoriasContainer =
    document.getElementById("categorias-container");

  let todosLosProductos = [];

  // =========================
  // CREAR CARD
  // =========================

  function createDonaCard({
    name,
    price,
    image,
    category,
    description
  }) {

    return `
      <div class="col-md-3">

        <div class="card h-100 border-0 custom-card">

          <img
            src="assets/img-products/${image}.jpg"
            class="card-img-top"
            alt="${name}"
          >

          <div class="card-body d-flex flex-column">

            <h5 class="card-title">
              ${name}
            </h5>

            <p class="card-text">
              Categoría:
              <strong>${category}</strong>
            </p>

            <p class="card-text small text-muted">
              ${description}
            </p>

            <p class="card-text">
              Precio:
              <strong class="price">
                $${price.toFixed(2)}
              </strong>
            </p>

            <button class="btn btn-cart w-100 mt-auto">
              Agregar al carrito
              &nbsp;
              <i class="bi bi-cart-plus"></i>
            </button>

          </div>

        </div>

      </div>
    `;
  }

  // =========================
  // MOSTRAR PRODUCTOS
  // =========================

  function renderProductos(productos) {

    const html = productos
      .map(producto => createDonaCard(producto))
      .join("");

    container.innerHTML = html;
  }

  // =========================
  // CREAR CATEGORÍAS
  // =========================

  function renderCategorias(productos) {

    const categorias = [
      "Todos",
      ...new Set(productos.map(p => p.category))
    ];

    categoriasContainer.innerHTML =
      categorias.map(categoria => `
        <button
          class="btn-categoria"
          data-category="${categoria}"
        >
          ${categoria}
        </button>
      `).join("");

    agregarEventosCategorias();
  }

  // =========================
  // EVENTOS BOTONES
  // =========================

  function agregarEventosCategorias() {

    const botones =
      document.querySelectorAll(".btn-categoria");

    botones.forEach((boton) => {

      boton.addEventListener("click", () => {

        botones.forEach(btn =>
          btn.classList.remove("active")
        );

        boton.classList.add("active");

        const categoria =
          boton.dataset.category;

        if (categoria === "Todos") {

          renderProductos(todosLosProductos);

        } else {

          const filtrados =
            todosLosProductos.filter(
              producto =>
                producto.category === categoria
            );

          renderProductos(filtrados);
        }

      });

    });

  }

  // =========================
  // CARGAR JSON
  // =========================

  async function loadDonas() {

    try {

      const response =
        await fetch("./assets/data/data_donas.json");

      if (!response.ok) {
        throw new Error("Error al cargar");
      }

      const donas =
        await response.json();

      todosLosProductos = donas;

      renderProductos(donas);

      renderCategorias(donas);

    } catch (error) {

      console.error(error);

      container.innerHTML = `
        <p class="text-danger text-center">
          Error cargando productos
        </p>
      `;
    }
  }

  loadDonas();

});