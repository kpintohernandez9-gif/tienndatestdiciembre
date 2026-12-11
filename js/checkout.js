/* KHC Online · Checkout: envío, pago y confirmación. */
(function () {
  "use strict";
  const KHC = window.KHC;
  let metodoPago = "tarjeta";

  function pintar() {
    const host = document.getElementById("checkoutContenido");
    const t = KHC.totales();

    if (t.detalle.length === 0) {
      host.innerHTML = `
        <div class="carrito-vacio">
          <p class="eyebrow">Bolsa vacía</p>
          <h2>No hay nada que pagar</h2>
          <p style="color:var(--suave);margin-bottom:1.6rem">Añade alguna pieza antes de finalizar la compra.</p>
          <a class="btn btn-primario" href="catalogo.html">Ir al catálogo</a>
        </div>`;
      return;
    }

    host.innerHTML = `
      <div class="checkout-layout">
        <form class="checkout-form" id="formCheckout" novalidate>
          <h2>Datos de envío</h2>
          <div class="form-rejilla">
            <div class="form-campo"><label for="nombre">Nombre</label><input id="nombre" required><span class="error"></span></div>
            <div class="form-campo"><label for="apellidos">Apellidos</label><input id="apellidos" required><span class="error"></span></div>
            <div class="form-campo completo"><label for="email">Correo electrónico</label><input id="email" type="email" required><span class="error"></span></div>
            <div class="form-campo completo"><label for="direccion">Dirección</label><input id="direccion" required><span class="error"></span></div>
            <div class="form-campo"><label for="ciudad">Ciudad</label><input id="ciudad" required><span class="error"></span></div>
            <div class="form-campo"><label for="cp">Código postal</label><input id="cp" inputmode="numeric" required><span class="error"></span></div>
            <div class="form-campo completo"><label for="telefono">Teléfono</label><input id="telefono" type="tel" required><span class="error"></span></div>
          </div>

          <h2 style="margin-top:2rem">Método de pago</h2>
          <div class="pago-opciones" id="pagoOpciones">
            <label class="pago-opcion ${metodoPago === "tarjeta" ? "activo" : ""}"><input type="radio" name="pago" value="tarjeta" ${metodoPago === "tarjeta" ? "checked" : ""}> Tarjeta de crédito / débito</label>
            <label class="pago-opcion ${metodoPago === "paypal" ? "activo" : ""}"><input type="radio" name="pago" value="paypal" ${metodoPago === "paypal" ? "checked" : ""}> PayPal</label>
            <label class="pago-opcion ${metodoPago === "contraentrega" ? "activo" : ""}"><input type="radio" name="pago" value="contraentrega" ${metodoPago === "contraentrega" ? "checked" : ""}> Pago contra entrega</label>
          </div>

          <div id="datosTarjeta" style="margin-top:1.2rem">
            <div class="form-rejilla">
              <div class="form-campo completo"><label for="tarjeta">Número de tarjeta</label><input id="tarjeta" inputmode="numeric" placeholder="0000 0000 0000 0000"><span class="error"></span></div>
              <div class="form-campo"><label for="caducidad">Caducidad</label><input id="caducidad" placeholder="MM/AA"><span class="error"></span></div>
              <div class="form-campo"><label for="cvc">CVC</label><input id="cvc" inputmode="numeric" placeholder="123"><span class="error"></span></div>
            </div>
          </div>

          <button class="btn btn-primario" type="submit" style="width:100%;margin-top:1.6rem">Confirmar pedido</button>
          <p class="carrito-nota">Demo: el pago es simulado y no se realiza ningún cargo.</p>
        </form>

        <aside class="checkout-resumen">
          <h3>Tu pedido</h3>
          ${t.detalle.map((it) => `
            <div class="checkout-linea">
              <img src="${it.producto.img}" alt="${KHC.escapeHtml(it.producto.nombre)}">
              <div>
                <div class="checkout-linea-nombre">${it.producto.nombre}</div>
                <div class="checkout-linea-meta">Talla ${it.talla} · Cant. ${it.cantidad}</div>
              </div>
              <div class="checkout-linea-precio">${formatoPrecio(it.producto.precio * it.cantidad)}</div>
            </div>`).join("")}
          <div class="resumen-linea"><span>Subtotal</span><span>${formatoPrecio(t.subtotal)}</span></div>
          ${t.descuento ? `<div class="resumen-linea"><span>Descuento</span><span>−${formatoPrecio(t.descuento)}</span></div>` : ""}
          <div class="resumen-linea"><span>Envío</span><span>${t.envio === 0 ? "Gratis" : formatoPrecio(t.envio)}</span></div>
          <div class="resumen-linea total"><span>Total</span><span>${formatoPrecio(t.total)}</span></div>
        </aside>
      </div>`;

    document.querySelectorAll('input[name="pago"]').forEach((r) =>
      r.addEventListener("change", () => {
        metodoPago = r.value;
        document.querySelectorAll(".pago-opcion").forEach((l) => l.classList.toggle("activo", l.querySelector("input").checked));
        document.getElementById("datosTarjeta").style.display = metodoPago === "tarjeta" ? "" : "none";
      }));
    document.getElementById("datosTarjeta").style.display = metodoPago === "tarjeta" ? "" : "none";

    document.getElementById("formCheckout").addEventListener("submit", (e) => {
      e.preventDefault();
      if (validar()) {
        const numero = "KHC-" + Math.floor(100000 + Math.random() * 900000);
        localStorage.setItem("khc_ultimo_pedido", JSON.stringify({
          numero, total: KHC.totales().total, email: document.getElementById("email").value,
        }));
        KHC.vaciarCarrito();
        location.href = "confirmacion.html?pedido=" + numero;
      }
    });
  }

  function validar() {
    let ok = true;
    const campos = [
      ["nombre", (v) => v.trim().length > 1],
      ["apellidos", (v) => v.trim().length > 1],
      ["email", (v) => /^\S+@\S+\.\S+$/.test(v)],
      ["direccion", (v) => v.trim().length > 5],
      ["ciudad", (v) => v.trim().length > 1],
      ["cp", (v) => /^\d{4,6}$/.test(v.trim())],
      ["telefono", (v) => v.trim().length >= 6],
    ];
    if (metodoPago === "tarjeta") {
      campos.push(["tarjeta", (v) => v.replace(/\s/g, "").length >= 12]);
      campos.push(["caducidad", (v) => /^\d{2}\/\d{2}$/.test(v.trim())]);
      campos.push(["cvc", (v) => /^\d{3,4}$/.test(v.trim())]);
    }
    campos.forEach(([id, test]) => {
      const input = document.getElementById(id);
      const err = input.parentElement.querySelector(".error");
      const valido = test(input.value);
      err.textContent = valido ? "" : "Revisa este campo";
      input.style.borderColor = valido ? "" : "#a3382e";
      if (!valido) ok = false;
    });
    if (!ok) KHC.toast("Revisa los campos marcados");
    return ok;
  }

  document.addEventListener("aura:cupon", pintar);
  document.addEventListener("DOMContentLoaded", pintar);
})();
