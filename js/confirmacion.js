/* KHC Online · Confirmación de pedido. */
(function () {
  "use strict";
  const KHC = window.KHC;

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(location.search);
    const numero = params.get("pedido") || "KHC-000000";
    const datos = JSON.parse(localStorage.getItem("khc_ultimo_pedido") || "{}");
    document.getElementById("confirmacionContenido").innerHTML = `
      <div class="confirmacion-icono">${KHC.SVG.check}</div>
      <p class="eyebrow">Pedido confirmado</p>
      <h1>Gracias por <em>elegir KHC</em></h1>
      <p>Tu pedido se ha registrado correctamente. Recibirás un correo de confirmación con los detalles y el seguimiento.</p>
      <p class="confirmacion-numero">N.º de pedido · ${numero}</p>
      ${datos.total ? `<p style="margin-bottom:2rem">Total: <strong>${formatoPrecio(datos.total)}</strong></p>` : ""}
      <div class="confirmacion-acciones">
        <a class="btn btn-primario" href="catalogo.html">Seguir comprando</a>
        <a class="btn btn-fantasma" href="index.html">Volver al inicio</a>
      </div>`;
  });
})();
