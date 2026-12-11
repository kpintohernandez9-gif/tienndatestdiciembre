/* KHC Online · Bolsa de compra. */
(function () {
  "use strict";
  const KHC = window.KHC;

  function pintar() {
    const host = document.getElementById("carritoContenido");
    const t = KHC.totales();

    if (t.detalle.length === 0) {
      host.innerHTML = `
        <div class="carrito-vacio">
          <p class="eyebrow">Vacía</p>
          <h2>Tu bolsa está vacía</h2>
          <p style="color:var(--suave);margin-bottom:1.6rem">Descubre sets, chándales, leggins y accesorios KHC.</p>
          <a class="btn btn-primario" href="catalogo.html">Explorar el catálogo</a>
        </div>`;
      return;
    }

    host.innerHTML = `
      <div class="carrito-layout">
        <div class="carrito-lineas">
          ${t.detalle.map((it) => `
            <div class="carrito-linea">
              <a href="producto.html?id=${it.producto.id}"><img src="${it.producto.img}" alt="${KHC.escapeHtml(it.producto.nombre)}"></a>
              <div>
                <div class="carrito-linea-nombre">${it.producto.nombre}</div>
                <div class="carrito-linea-meta">Talla ${it.talla} · ${it.producto.color.nombre}</div>
                <div class="carrito-linea-precio">${formatoPrecio(it.producto.precio)}</div>
                <div class="carrito-linea-controles">
                  <div class="cantidad">
                    <button data-carrito-menos="${it.indice}" aria-label="Menos">−</button>
                    <input value="${it.cantidad}" readonly>
                    <button data-carrito-mas="${it.indice}" aria-label="Más">+</button>
                  </div>
                  <button class="carrito-quitar" data-carrito-quitar="${it.indice}">Quitar</button>
                </div>
              </div>
              <div class="carrito-linea-total">${formatoPrecio(it.producto.precio * it.cantidad)}</div>
            </div>`).join("")}
        </div>

        <aside class="carrito-resumen">
          <h3>Resumen</h3>
          <div class="resumen-linea"><span>Subtotal</span><span>${formatoPrecio(t.subtotal)}</span></div>
          ${t.descuento ? `<div class="resumen-linea"><span>Descuento (${t.cupon.codigo})</span><span>−${formatoPrecio(t.descuento)}</span></div>` : ""}
          <div class="resumen-linea"><span>Envío</span><span class="${t.envio === 0 ? "gratis" : ""}">${t.envio === 0 ? "Gratis" : formatoPrecio(t.envio)}</span></div>
          <div class="resumen-linea total"><span>Total</span><span>${formatoPrecio(t.total)}</span></div>
          <form class="cupon" id="cuponForm">
            <input type="text" id="cuponInput" placeholder="Cupón (KHC10)" aria-label="Cupón de descuento">
            <button class="btn btn-fantasma" type="submit">Aplicar</button>
          </form>
          <a class="btn btn-primario" href="checkout.html">Finalizar compra</a>
          <p class="carrito-nota">Impuestos incluidos. Envío calculado según destino.</p>
        </aside>
      </div>`;
  }

  document.addEventListener("click", (e) => {
    const menos = e.target.closest("[data-carrito-menos]");
    if (menos) { const items = KHC.leerCarrito(); KHC.cambiarCantidad(+menos.dataset.carritoMenos, items[+menos.dataset.carritoMenos].cantidad - 1); return; }
    const mas = e.target.closest("[data-carrito-mas]");
    if (mas) { const items = KHC.leerCarrito(); KHC.cambiarCantidad(+mas.dataset.carritoMas, items[+mas.dataset.carritoMas].cantidad + 1); return; }
    const quitar = e.target.closest("[data-carrito-quitar]");
    if (quitar) { KHC.quitarLinea(+quitar.dataset.carritoQuitar); return; }
  });

  document.addEventListener("aura:cupon", pintar);
  document.addEventListener("DOMContentLoaded", pintar);
})();
