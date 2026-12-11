/* KHC Online · Catálogo: filtros, búsqueda, ordenación y URL. */
(function () {
  "use strict";
  const KHC = window.KHC;

  const params = new URLSearchParams(location.search);
  const estado = {
    generos: params.get("genero") ? [params.get("genero")] : [],
    categorias: params.get("cat") ? [params.get("cat")] : [],
    coleccion: params.get("coleccion") || "",
    colores: params.get("color") ? [params.get("color")] : [],
    tallas: params.get("talla") ? [params.get("talla")] : [],
    precio: "todos",
    q: params.get("q") || "",
    orden: params.get("orden") || "relevancia",
  };

  const TODAS_TALLAS = ["XS", "S", "M", "L", "XL", "XXL", "Única"];
  const RANGOS = [
    { id: "todos", nombre: "Todos los precios", test: () => true },
    { id: "0-40", nombre: "Menos de 40 €", test: (p) => p.precio < 40 },
    { id: "40-70", nombre: "40 € – 70 €", test: (p) => p.precio >= 40 && p.precio <= 70 },
    { id: "70-999", nombre: "Más de 70 €", test: (p) => p.precio > 70 },
  ];

  /* ---------- Construir filtros ---------- */
  function pintarFiltros() {
    document.getElementById("filtroGenero").innerHTML = [
      { id: "mujer", nombre: "Mujer" }, { id: "hombre", nombre: "Hombre" }, { id: "unisex", nombre: "Unisex" },
    ].map((g) => `<label><input type="checkbox" data-filtro-genero value="${g.id}" ${estado.generos.includes(g.id) ? "checked" : ""}> ${g.nombre}</label>`).join("");

    document.getElementById("filtroCategoria").innerHTML = CATEGORIAS.map((c) =>
      `<label><input type="checkbox" data-filtro-categoria value="${c.id}" ${estado.categorias.includes(c.id) ? "checked" : ""}> ${c.nombre}</label>`).join("");

    document.getElementById("filtroColor").innerHTML = COLORES.map((c) =>
      `<button type="button" class="filtro-color ${estado.colores.includes(c.id) ? "activo" : ""}" data-filtro-color="${c.id}" title="${c.nombre}" aria-label="Color ${c.nombre}" style="background:${c.hex}"></button>`).join("");

    document.getElementById("filtroTalla").innerHTML = TODAS_TALLAS.map((t) =>
      `<label><input type="checkbox" data-filtro-talla value="${t}" ${estado.tallas.includes(t) ? "checked" : ""}> ${t}</label>`).join("");

    document.getElementById("filtroPrecio").innerHTML = RANGOS.map((r) =>
      `<label><input type="radio" name="precio" data-filtro-precio value="${r.id}" ${estado.precio === r.id ? "checked" : ""}> ${r.nombre}</label>`).join("");
  }

  /* ---------- Filtrar ---------- */
  function filtrar() {
    let lista = PRODUCTOS.slice();

    if (estado.generos.length) lista = lista.filter((p) => estado.generos.includes(p.genero));
    if (estado.categorias.length) lista = lista.filter((p) => estado.categorias.includes(p.categoria));
    if (estado.coleccion) lista = lista.filter((p) => p.colecciones.includes(estado.coleccion));
    if (estado.colores.length) {
      const keys = new Set(estado.colores.flatMap((id) => {
        const c = COLORES.find((x) => x.id === id);
        return c ? c.keys : [];
      }));
      lista = lista.filter((p) => keys.has(p.color.key));
    }
    if (estado.tallas.length) lista = lista.filter((p) => p.tallas.some((t) => estado.tallas.includes(t)));
    const rango = RANGOS.find((r) => r.id === estado.precio) || RANGOS[0];
    lista = lista.filter(rango.test);

    if (estado.q) {
      const texto = estado.q.toLowerCase();
      lista = lista.filter((p) => [p.nombre, KHC.categoriaNombre(p.categoria), p.color.nombre, p.descripcion].join(" ").toLowerCase().includes(texto));
    }

    switch (estado.orden) {
      case "precio-asc": lista.sort((a, b) => a.precio - b.precio); break;
      case "precio-desc": lista.sort((a, b) => b.precio - a.precio); break;
      case "valoracion": lista.sort((a, b) => b.rating - a.rating); break;
      case "novedades": lista.sort((a, b) => (b.badge === "Nuevo") - (a.badge === "Nuevo")); break;
      default: lista.sort((a, b) => b.resenas - a.resenas);
    }
    return lista;
  }

  /* ---------- Render ---------- */
  function render() {
    const lista = filtrar();
    const grid = document.getElementById("grid-catalogo");
    const vacio = document.getElementById("catalogoVacio");
    grid.innerHTML = lista.map(window.KHC.tarjetaProducto).join("");
    vacio.hidden = lista.length > 0;
    document.getElementById("catalogoContador").textContent = `${lista.length} producto${lista.length === 1 ? "" : "s"}`;
    actualizarTitulo();
    // re-observar animaciones de las tarjetas nuevas
    grid.querySelectorAll(".revelar").forEach((el) => {
      requestAnimationFrame(() => el.classList.add("visible"));
    });
  }

  function actualizarTitulo() {
    const titulo = document.getElementById("catalogoTitulo");
    const sub = document.getElementById("catalogoSub");
    if (estado.coleccion) {
      const nombres = { viaje: "Sets de viaje", esencial: "Básicos KHC", nuevo: "Novedades" };
      titulo.innerHTML = `${nombres[estado.coleccion] || "Colección"} <em>KHC</em>`;
      sub.textContent = "Piezas seleccionadas de la colección.";
    } else if (estado.categorias.length === 1) {
      titulo.innerHTML = `${KHC.categoriaNombre(estado.categorias[0])} <em>KHC</em>`;
      sub.textContent = "Ropa 100% deportiva en colores pastel y tonos tierra.";
    } else if (estado.generos.length === 1) {
      titulo.innerHTML = estado.generos[0] === "hombre" ? "Hombre <em>KHC</em>" : "Mujer <em>KHC</em>";
      sub.textContent = "Sets, chándales, leggins, shorts y accesorios.";
    } else if (estado.q) {
      titulo.innerHTML = `Resultados para <em>${KHC.escapeHtml(estado.q)}</em>`;
      sub.textContent = "Estas son las piezas que coinciden con tu búsqueda.";
    }
  }

  function sincronizarURL() {
    const p = new URLSearchParams();
    if (estado.generos.length === 1) p.set("genero", estado.generos[0]);
    if (estado.categorias.length === 1) p.set("cat", estado.categorias[0]);
    if (estado.coleccion) p.set("coleccion", estado.coleccion);
    if (estado.colores.length === 1) p.set("color", estado.colores[0]);
    if (estado.tallas.length === 1) p.set("talla", estado.tallas[0]);
    if (estado.q) p.set("q", estado.q);
    if (estado.orden !== "relevancia") p.set("orden", estado.orden);
    history.replaceState(null, "", "catalogo.html" + (p.toString() ? `?${p}` : ""));
  }

  /* ---------- Eventos ---------- */
  function init() {
    pintarFiltros();
    document.getElementById("catalogoBusqueda").value = estado.q;
    document.getElementById("catalogoOrden").value = estado.orden;

    document.addEventListener("change", (e) => {
      const t = e.target;
      if (t.dataset.filtroGenero) {
        estado.generos = Array.from(document.querySelectorAll("[data-filtro-genero]:checked")).map((x) => x.value);
      } else if (t.dataset.filtroCategoria) {
        estado.categorias = Array.from(document.querySelectorAll("[data-filtro-categoria]:checked")).map((x) => x.value);
      } else if (t.dataset.filtroTalla) {
        estado.tallas = Array.from(document.querySelectorAll("[data-filtro-talla]:checked")).map((x) => x.value);
      } else if (t.dataset.filtroPrecio) {
        estado.precio = t.value;
      } else if (t.id === "catalogoOrden") {
        estado.orden = t.value;
      } else return;
      render(); sincronizarURL();
    });

    document.addEventListener("click", (e) => {
      const color = e.target.closest("[data-filtro-color]");
      if (color) {
        const id = color.dataset.filtroColor;
        estado.colores = estado.colores.includes(id) ? estado.colores.filter((c) => c !== id) : [...estado.colores, id];
        document.querySelectorAll("[data-filtro-color]").forEach((b) =>
          b.classList.toggle("activo", estado.colores.includes(b.dataset.filtroColor)));
        render(); sincronizarURL();
        return;
      }
      if (e.target.closest("#filtrosToggle")) {
        document.getElementById("filtrosCuerpo").classList.toggle("abierto");
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "catalogoBusqueda") {
        estado.q = e.target.value;
        render(); sincronizarURL();
      }
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
