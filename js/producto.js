/* KHC Online · Ficha de producto. */
(function () {
  "use strict";
  const KHC = window.KHC;

  const id = new URLSearchParams(location.search).get("id");
  const p = obtenerProducto(id);

  if (!p) {
    document.getElementById("productoLayout").innerHTML = `
      <div class="catalogo-vacio" style="grid-column:1/-1">
        <h2 style="font-size:2.4rem">No hemos encontrado esta pieza</h2>
        <p>Puede que se haya agotado o que el enlace no sea correcto.</p>
        <p style="margin-top:1.5rem"><a class="btn btn-primario" href="catalogo.html">Volver al catálogo</a></p>
      </div>`;
    return;
  }

  document.title = `${p.nombre} — KHC Online`;
  document.getElementById("migaNombre").textContent = p.nombre;

  let tallaSeleccionada = null;
  let cantidad = 1;
  let indiceGaleria = 0;
  const galeria = [p.img, ...p.galeria];

  function pintar() {
    const esFav = KHC.leerFavs().includes(p.id);
    document.getElementById("productoLayout").innerHTML = `
      <div class="producto-galeria">
        <div class="producto-galeria-miniaturas">
          ${galeria.map((src, i) => `<button class="${i === indiceGaleria ? "activo" : ""}" data-mini="${i}"><img src="${src}" alt="${KHC.escapeHtml(p.nombre)} vista ${i + 1}"></button>`).join("")}
        </div>
        <div class="producto-galeria-principal">
          <img id="galeriaPrincipal" src="${galeria[indiceGaleria]}" alt="${KHC.escapeHtml(p.nombre)}">
          <span class="producto-marca">KHC</span>
        </div>
      </div>

      <div class="producto-info">
        <p class="pcard-marca-texto">KHC · ${KHC.categoriaNombre(p.categoria)}</p>
        <h1 class="producto-nombre">${p.nombre}</h1>
        <div class="producto-valoracion">★ ${p.rating.toFixed(1)} · ${p.resenas} reseñas</div>
        <div class="producto-precio">
          ${p.precioAntes ? `<span class="antes">${formatoPrecio(p.precioAntes)}</span>` : ""}
          ${formatoPrecio(p.precio)}
        </div>
        <p class="producto-descripcion">${p.descripcion}</p>

        <div class="producto-opcion">
          <div class="producto-opcion-titulo">Color <span>${p.color.nombre}</span></div>
          <div class="pcard-colores">
            <span class="punto-color" style="background:${p.color.hex};width:18px;height:18px"></span>
          </div>
        </div>

        <div class="producto-opcion">
          <div class="producto-opcion-titulo">Talla <span id="tallaElegida">${tallaSeleccionada ? "Has elegido " + tallaSeleccionada : "Selecciona una talla"}</span></div>
          <div class="tallas">
            ${p.tallas.map((t) => `<button class="talla-btn ${tallaSeleccionada === t ? "activo" : ""}" data-talla="${t}">${t}</button>`).join("")}
          </div>
        </div>

        <div class="producto-opcion">
          <div class="producto-opcion-titulo">Cantidad</div>
          <div class="cantidad">
            <button id="cantMenos" aria-label="Menos">−</button>
            <input id="cantInput" value="${cantidad}" readonly>
            <button id="cantMas" aria-label="Más">+</button>
          </div>
        </div>

        <div class="producto-acciones">
          <button class="btn btn-primario" id="btnAnadir">Añadir a la bolsa</button>
          <button class="btn btn-fav ${esFav ? "activo" : ""}" data-fav="${p.id}" aria-label="Guardar en favoritos">
            ${esFav ? KHC.SVG.corazonRelleno : KHC.SVG.corazon}
          </button>
        </div>

        <div class="producto-beneficios">
          <span>${KHC.SVG.envio} Envío gratis +60 €</span>
          <span>${KHC.SVG.devolucion} Devolución 30 días</span>
          <span>${KHC.SVG.calidad} Tejido premium</span>
        </div>

        <div class="producto-detalles">
          <details open>
            <summary>Detalle y tejidos</summary>
            <ul>${p.detalles.map((d) => `<li>${d}</li>`).join("")}</ul>
          </details>
          <details>
            <summary>Guía de tallas</summary>
            <ul>
              <li>XS – 34/36 · S – 36/38 · M – 38/40</li>
              <li>L – 40/42 · XL – 42/44 · XXL – 44/46</li>
              <li>Entre medidas, te recomendamos la talla superior.</li>
            </ul>
          </details>
          <details>
            <summary>Envíos y devoluciones</summary>
            <ul>
              <li>Envío en 24–72 h laborables.</li>
              <li>Gratis a partir de 60 €.</li>
              <li>Devoluciones gratuitas durante 30 días.</li>
            </ul>
          </details>
        </div>
      </div>`;

    document.querySelectorAll("[data-mini]").forEach((b) =>
      b.addEventListener("click", () => {
        indiceGaleria = +b.dataset.mini;
        document.querySelectorAll("[data-mini]").forEach((x) => x.classList.toggle("activo", x === b));
        document.getElementById("galeriaPrincipal").src = galeria[indiceGaleria];
      }));

    document.querySelectorAll("[data-talla]").forEach((b) =>
      b.addEventListener("click", () => {
        tallaSeleccionada = b.dataset.talla;
        document.querySelectorAll("[data-talla]").forEach((x) => x.classList.toggle("activo", x === b));
        document.getElementById("tallaElegida").textContent = `Has elegido ${tallaSeleccionada}`;
      }));

    document.getElementById("cantMenos").addEventListener("click", () => { cantidad = Math.max(1, cantidad - 1); document.getElementById("cantInput").value = cantidad; });
    document.getElementById("cantMas").addEventListener("click", () => { cantidad = Math.min(99, cantidad + 1); document.getElementById("cantInput").value = cantidad; });

    document.getElementById("btnAnadir").addEventListener("click", () => {
      if (!tallaSeleccionada) { KHC.toast("Selecciona primero una talla"); return; }
      KHC.anadirAlCarrito(p.id, tallaSeleccionada, cantidad);
    });

    document.getElementById("grid-relacionados").innerHTML = PRODUCTOS
      .filter((x) => x.categoria === p.categoria && x.id !== p.id)
      .slice(0, 4)
      .map(KHC.tarjetaProducto)
      .join("");
    requestAnimationFrame(() => {
      document.querySelectorAll("#grid-relacionados .revelar").forEach((el) => el.classList.add("visible"));
    });
  }

  document.addEventListener("DOMContentLoaded", pintar);
})();
