/* KHC Online · Portada: rellena las colecciones y los contadores. */
(function () {
  "use strict";
  const KHC = window.KHC;

  function pintarGrid(id, lista) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = lista.map(KHC.tarjetaProducto).join("");
  }

  // Sets de viaje (colección "viaje")
  pintarGrid("grid-viaje", productosPorColeccion("viaje", 8));

  // Más deseados: bestsellers y mejor valorados
  const deseados = PRODUCTOS.filter((p) => p.badge === "Bestseller" || p.rating >= 4.85)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);
  pintarGrid("grid-bestsellers", deseados);

  // Leggins
  pintarGrid("grid-leggins", PRODUCTOS.filter((p) => p.categoria === "leggins").slice(0, 4));

  // Accesorios
  pintarGrid("grid-accesorios", PRODUCTOS.filter((p) => p.categoria === "accesorios"));

  // Contadores de categoría
  document.querySelectorAll("[data-count]").forEach((el) => {
    const clave = el.dataset.count;
    let n;
    if (clave === "mujer" || clave === "hombre") n = PRODUCTOS.filter((p) => p.genero === clave).length;
    else n = PRODUCTOS.filter((p) => p.categoria === clave).length;
    el.textContent = `${n} productos`;
  });

  // Iconos de valores
  document.querySelectorAll("[data-icono]").forEach((el) => {
    el.innerHTML = KHC.SVG[el.dataset.icono] || "";
  });
})();
