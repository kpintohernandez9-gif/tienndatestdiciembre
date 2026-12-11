/* ============================================================
   KHC · Lógica compartida
   Cabecera, pie, carrito, buscador, favoritos, animaciones.
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- Iconos SVG ---------- */
  const SVG = {
    buscar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    usuario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6"/></svg>',
    corazon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 20s-7-4.6-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.4-9.2 9-9.2 9Z"/></svg>',
    corazonRelleno: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.6-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.4-9.2 9-9.2 9Z"/></svg>',
    envio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    devolucion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v4h4"/></svg>',
    calidad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/></svg>',
    talla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 7h18v10H3z"/><path d="M7 7v4M11 7v4M15 7v4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 12 5 5L20 6"/></svg>',
    brillo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
  };

  const NAV = [
    { nombre: "Inicio", url: "index.html" },
    { nombre: "Mujer", url: "catalogo.html?genero=mujer" },
    { nombre: "Hombre", url: "catalogo.html?genero=hombre" },
    { nombre: "Sets", url: "catalogo.html?cat=sets" },
    { nombre: "Leggins", url: "catalogo.html?cat=leggins" },
    { nombre: "Shorts", url: "catalogo.html?cat=shorts" },
    { nombre: "Chándales", url: "catalogo.html?cat=chandal" },
    { nombre: "Accesorios", url: "catalogo.html?cat=accesorios" },
  ];

  /* ---------- Cabecera y pie ---------- */
  function renderCabecera() {
    const host = document.getElementById("cabecera");
    if (!host) return;
    const activa = window.PAGINA_ACTIVA || "";
    host.innerHTML = `
      <div class="anuncio">Envío gratuito en pedidos superiores a 60 € &nbsp;·&nbsp; Devoluciones en 30 días</div>
      <div class="contenedor cabecera-interior">
        <div class="cabecera-izq">
          <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú"><span></span><span></span><span></span></button>
          <button class="icono-btn" id="buscarBtn" aria-label="Buscar">${SVG.buscar}</button>
        </div>
        <a class="logo" href="index.html">KHC<small>online</small></a>
        <div class="cabecera-der">
          <button class="icono-btn" id="cuentaBtn" aria-label="Cuenta">${SVG.usuario}</button>
          <button class="icono-btn" id="carritoBtn" aria-label="Carrito">${SVG.bolsa}<span class="contador-carrito" id="carritoContador">0</span></button>
        </div>
      </div>
      <nav class="nav-principal" aria-label="Navegación principal">
        <div class="contenedor">
          <ul>${NAV.map((n) => `<li><a href="${n.url}" class="${activa === n.nombre ? "activo" : ""}">${n.nombre}</a></li>`).join("")}</ul>
        </div>
      </nav>`;
  }

  function renderPie() {
    const host = document.getElementById("pie");
    if (!host) return;
    host.innerHTML = `
      <div class="contenedor">
        <div class="pie-rejilla">
          <div>
            <div class="pie-logo">KHC</div>
            <p class="pie-texto">Ropa deportiva para mujer y hombre. Tejidos suaves, colores serenos y diseños que se mueven contigo.</p>
          </div>
          <div>
            <h5>Tienda</h5>
            <ul>
              <li><a href="catalogo.html?genero=mujer">Mujer</a></li>
              <li><a href="catalogo.html?genero=hombre">Hombre</a></li>
              <li><a href="catalogo.html?cat=sets">Sets</a></li>
              <li><a href="catalogo.html?cat=chandal">Chándales</a></li>
              <li><a href="catalogo.html?cat=accesorios">Accesorios</a></li>
            </ul>
          </div>
          <div>
            <h5>Ayuda</h5>
            <ul>
              <li><a href="catalogo.html">Envíos y entregas</a></li>
              <li><a href="catalogo.html">Devoluciones</a></li>
              <li><a href="catalogo.html">Guía de tallas</a></li>
              <li><a href="catalogo.html">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h5>KHC</h5>
            <ul>
              <li><a href="index.html">Nuestro manifiesto</a></li>
              <li><a href="index.html#newsletter">Newsletter</a></li>
              <li><a href="catalogo.html">Colecciones</a></li>
            </ul>
          </div>
        </div>
        <div class="pie-pie">
          <span>© 2026 KHC Online · Hecho con calma en Madrid</span>
          <span>Privacidad · Términos · Cookies</span>
        </div>
      </div>`;
  }

  /* ---------- Carrito ---------- */
  const CLAVE_CARRITO = "khc_carrito_v1";
  const CLAVE_CUPON = "khc_cupon_v1";
  const CLAVE_FAVS = "khc_favs_v1";
  const UMBRAL_ENVIO = 60;
  const COSTO_ENVIO = 4.95;
  const CUPONES = {
    KHC10: { tipo: "porcentaje", valor: 10, nombre: "10% de descuento" },
    KHC15: { tipo: "porcentaje", valor: 15, nombre: "15% de descuento" },
    ENVIOGRATIS: { tipo: "envio", valor: 0, nombre: "Envío gratuito" },
  };

  function leerCarrito() {
    try { return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || []; } catch { return []; }
  }
  function guardarCarrito(items) {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items));
    actualizarContador();
    renderDrawer();
  }
  function leerFavs() {
    try { return JSON.parse(localStorage.getItem(CLAVE_FAVS)) || []; } catch { return []; }
  }
  function guardarFavs(ids) { localStorage.setItem(CLAVE_FAVS, JSON.stringify(ids)); }
  function leerCupon() {
    try { return JSON.parse(localStorage.getItem(CLAVE_CUPON)); } catch { return null; }
  }
  function guardarCupon(c) { c ? localStorage.setItem(CLAVE_CUPON, JSON.stringify(c)) : localStorage.removeItem(CLAVE_CUPON); }

  function detalleCarrito() {
    return leerCarrito().map((it, i) => {
      const p = obtenerProducto(it.id);
      return p ? { ...it, indice: i, producto: p } : null;
    }).filter(Boolean);
  }

  function totales() {
    const detalle = detalleCarrito();
    const subtotal = detalle.reduce((s, it) => s + it.producto.precio * it.cantidad, 0);
    const cupon = leerCupon();
    let descuento = 0;
    if (cupon && cupon.tipo === "porcentaje") descuento = subtotal * cupon.valor / 100;
    let envio = subtotal - descuento >= UMBRAL_ENVIO ? 0 : COSTO_ENVIO;
    if (cupon && cupon.tipo === "envio") envio = 0;
    if (detalle.length === 0) envio = 0;
    return { detalle, subtotal, descuento, envio, total: subtotal - descuento + envio, cupon, umbral: UMBRAL_ENVIO };
  }

  function anadirAlCarrito(id, talla, cantidad = 1) {
    const items = leerCarrito();
    const p = obtenerProducto(id);
    if (!p) return;
    const t = talla || p.tallas[0];
    const idx = items.findIndex((it) => it.id === id && it.talla === t);
    if (idx >= 0) items[idx].cantidad = Math.min(99, items[idx].cantidad + cantidad);
    else items.push({ id, talla: t, cantidad });
    guardarCarrito(items);
    toast(`${p.nombre} · Talla ${t} añadido a la bolsa`);
  }

  function cambiarCantidad(indice, cantidad) {
    const items = leerCarrito();
    if (!items[indice]) return;
    items[indice].cantidad = Math.max(1, Math.min(99, cantidad));
    guardarCarrito(items);
  }

  function quitarLinea(indice) {
    const items = leerCarrito();
    items.splice(indice, 1);
    guardarCarrito(items);
  }

  function vaciarCarrito() {
    guardarCarrito([]);
    guardarCupon(null);
  }

  /* ---------- Favoritos ---------- */
  function alternarFav(id) {
    let favs = leerFavs();
    if (favs.includes(id)) { favs = favs.filter((f) => f !== id); toast("Eliminado de favoritos"); }
    else { favs.push(id); toast("Guardado en favoritos"); }
    guardarFavs(favs);
    $$("[data-fav]").forEach((b) => {
      if (b.dataset.fav === id) {
        b.classList.toggle("activo", favs.includes(id));
        b.innerHTML = favs.includes(id) ? SVG.corazonRelleno : SVG.corazon;
      }
    });
    $$("[data-fav-contador]").forEach((el) => (el.textContent = favs.length));
  }

  /* ---------- Drawer ---------- */
  function renderDrawer() {
    const cuerpo = document.getElementById("drawerCuerpo");
    if (!cuerpo) return;
    const t = totales();
    if (t.detalle.length === 0) {
      cuerpo.innerHTML = `<div class="drawer-vacio">
        <p>Tu bolsa está vacía.</p>
        <button class="btn btn-fantasma" data-cerrar-drawer>Seguir explorando</button>
      </div>`;
    } else {
      cuerpo.innerHTML = t.detalle.map((it) => `
        <div class="drawer-linea">
          <a href="producto.html?id=${it.producto.id}"><img src="${it.producto.img}" alt="${escapeHtml(it.producto.nombre)}"></a>
          <div>
            <div class="drawer-linea-nombre">${it.producto.nombre}</div>
            <div class="drawer-linea-meta">Talla ${it.talla} · ${it.producto.color.nombre}</div>
            <div class="drawer-linea-precio">${formatoPrecio(it.producto.precio)}</div>
            <div class="drawer-linea-controles">
              <div class="cantidad">
                <button data-drawer-menos="${it.indice}" aria-label="Menos">−</button>
                <input value="${it.cantidad}" readonly>
                <button data-drawer-mas="${it.indice}" aria-label="Más">+</button>
              </div>
              <button class="carrito-quitar" data-drawer-quitar="${it.indice}">Quitar</button>
            </div>
          </div>
        </div>`).join("");
    }
    const pie = document.getElementById("drawerPie");
    if (pie) {
      if (t.detalle.length === 0) { pie.style.display = "none"; }
      else {
        pie.style.display = "";
        pie.innerHTML = `
          <div class="drawer-subtotal"><span>Subtotal</span><strong>${formatoPrecio(t.subtotal)}</strong></div>
          <div class="drawer-envio">${t.envio === 0 ? "Envío gratuito" : `Te faltan ${formatoPrecio(t.umbral - t.subtotal)} para el envío gratis`}</div>
          <a class="btn btn-primario" href="carrito.html" data-cerrar-drawer>Finalizar compra</a>`;
      }
    }
  }

  function abrirDrawer() {
    renderDrawer();
    $("#drawer")?.classList.add("abierto");
    $("#drawerFondo")?.classList.add("abierto");
    document.body.style.overflow = "hidden";
  }
  function cerrarDrawer() {
    $("#drawer")?.classList.remove("abierto");
    $("#drawerFondo")?.classList.remove("abierto");
    document.body.style.overflow = "";
  }

  /* ---------- Buscador ---------- */
  function renderBuscador() {
    const host = document.getElementById("buscadorPanel");
    if (!host) return;
    host.innerHTML = `
      <div class="contenedor">
        <form class="buscador-form" id="buscadorForm">
          <input type="search" id="buscadorInput" placeholder="Busca leggins, chándales, sets…" autocomplete="off">
          <button type="button" class="icono-btn" id="buscadorCerrar" aria-label="Cerrar">${SVG.buscar}</button>
        </form>
        <div class="buscador-resultados" id="buscadorResultados"></div>
      </div>`;
  }

  function buscar(q) {
    const texto = q.trim().toLowerCase();
    const host = document.getElementById("buscadorResultados");
    if (!host) return;
    if (!texto) { host.innerHTML = ""; return; }
    const resultados = PRODUCTOS.filter((p) =>
      [p.nombre, categoriaNombre(p.categoria), p.color.nombre, p.descripcion].join(" ").toLowerCase().includes(texto)
    ).slice(0, 8);
    host.innerHTML = resultados.length
      ? resultados.map((p) => `
        <a class="buscador-resultado" href="producto.html?id=${p.id}">
          <img src="${p.img}" alt="${escapeHtml(p.nombre)}">
          <span><span class="buscador-resultado-nombre">${p.nombre}</span><br>
          <span class="buscador-resultado-precio">${formatoPrecio(p.precio)}</span></span>
        </a>`).join("")
      : `<p style="grid-column:1/-1;color:var(--suave)">No hemos encontrado nada para “${escapeHtml(q)}”.</p>`;
  }

  function abrirBuscador() {
    $("#buscadorPanel")?.classList.add("abierto");
    $("#buscadorFondo")?.classList.add("abierto");
    setTimeout(() => $("#buscadorInput")?.focus(), 250);
  }
  function cerrarBuscador() {
    $("#buscadorPanel")?.classList.remove("abierto");
    $("#buscadorFondo")?.classList.remove("abierto");
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.innerHTML = `${SVG.check}<span>${escapeHtml(msg)}</span>`;
    el.classList.add("abierto");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("abierto"), 2600);
  }

  /* ---------- Tarjeta de producto ---------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function tarjetaProducto(p) {
    const favs = leerFavs();
    const esFav = favs.includes(p.id);
    return `
      <article class="pcard revelar">
        <div class="pcard-media">
          <a href="producto.html?id=${p.id}" aria-label="${escapeHtml(p.nombre)}">
            <img src="${p.img}" alt="${escapeHtml(p.nombre)}" loading="lazy">
          </a>
          ${p.badge ? `<span class="pcard-badge">${p.badge}</span>` : ""}
          <span class="pcard-marca">KHC</span>
          <button class="pcard-fav ${esFav ? "activo" : ""}" data-fav="${p.id}" aria-label="Guardar en favoritos">
            ${esFav ? SVG.corazonRelleno : SVG.corazon}
          </button>
          <div class="pcard-rapido">
            <div class="pcard-rapido-titulo">Selecciona tu talla</div>
            <div class="pcard-rapido-tallas">
              ${p.tallas.map((t) => `<button data-agregar="${p.id}" data-talla="${t}">${t}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="pcard-info">
          <h3 class="pcard-nombre"><a href="producto.html?id=${p.id}">${p.nombre}</a></h3>
          <div class="pcard-meta">
            <span class="pcard-precio">
              ${p.precioAntes ? `<span class="antes">${formatoPrecio(p.precioAntes)}</span>` : ""}
              ${formatoPrecio(p.precio)}
            </span>
            <span class="pcard-valoracion">★ ${p.rating.toFixed(1)}</span>
          </div>
          <div class="pcard-colores">
            <span class="punto-color" title="${p.color.nombre}" style="background:${p.color.hex}"></span>
            <span style="font-size:.72rem;color:var(--suave)">${p.color.nombre}</span>
          </div>
        </div>
      </article>`;
  }

  function actualizarContador() {
    const n = leerCarrito().reduce((s, it) => s + it.cantidad, 0);
    $$(".contador-carrito").forEach((el) => (el.textContent = n));
  }

  /* ---------- Animaciones ---------- */
  function initRevelar() {
    const els = $$(".revelar");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("visible")); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((e) => obs.observe(e));
  }

  /* ---------- Menú móvil ---------- */
  function renderMenuMovil() {
    const host = document.getElementById("menuMovil");
    if (!host) return;
    host.innerHTML = `
      <div class="menu-movil-cabecera">
        <span class="logo" style="font-size:1.4rem">KHC<small>online</small></span>
        <button class="drawer-cerrar" id="menuCerrar" aria-label="Cerrar menú">×</button>
      </div>
      <nav>${NAV.map((n) => `<a href="${n.url}">${n.nombre}</a>`).join("")}</nav>
      <small>Envío gratis a partir de 60 €</small>`;
  }

  /* ---------- Inyección de capas globales ---------- */
  function inyectarCapas() {
    const div = document.createElement("div");
    div.innerHTML = `
      <div class="drawer-fondo" id="drawerFondo"></div>
      <aside class="drawer" id="drawer" aria-label="Bolsa de compra">
        <div class="drawer-cabecera">
          <h3>Tu bolsa <span class="contador-carrito" id="drawerContador">0</span></h3>
          <button class="drawer-cerrar" data-cerrar-drawer aria-label="Cerrar">×</button>
        </div>
        <div class="drawer-cuerpo" id="drawerCuerpo"></div>
        <div class="drawer-pie" id="drawerPie"></div>
      </aside>
      <div class="buscador-fondo" id="buscadorFondo"></div>
      <div class="buscador-panel" id="buscadorPanel"></div>
      <div class="menu-movil" id="menuMovil"></div>
      <div class="toast" id="toast" role="status"></div>`;
    document.body.appendChild(div);
  }

  /* ---------- Eventos delegados ---------- */
  function initEventos() {
    document.addEventListener("click", (e) => {
      const agregar = e.target.closest("[data-agregar]");
      if (agregar) {
        e.preventDefault();
        anadirAlCarrito(agregar.dataset.agregar, agregar.dataset.talla, 1);
        cerrarDrawer();
        return;
      }
      const fav = e.target.closest("[data-fav]");
      if (fav) { e.preventDefault(); alternarFav(fav.dataset.fav); return; }

      if (e.target.closest("#carritoBtn")) { abrirDrawer(); return; }
      if (e.target.closest("[data-cerrar-drawer]")) { cerrarDrawer(); return; }
      if (e.target.closest("#drawerFondo")) { cerrarDrawer(); return; }

      if (e.target.closest("#buscarBtn")) { abrirBuscador(); return; }
      if (e.target.closest("#buscadorCerrar") || e.target.closest("#buscadorFondo")) { cerrarBuscador(); return; }

      if (e.target.closest("#menuToggle")) { $("#menuMovil")?.classList.add("abierto"); document.body.style.overflow = "hidden"; return; }
      if (e.target.closest("#menuCerrar")) { $("#menuMovil")?.classList.remove("abierto"); document.body.style.overflow = ""; return; }
      if (e.target.closest("#menuMovil nav a")) { $("#menuMovil")?.classList.remove("abierto"); document.body.style.overflow = ""; return; }

      if (e.target.closest("#cuentaBtn")) { toast("Tu cuenta estará disponible muy pronto"); return; }

      const menos = e.target.closest("[data-drawer-menos]");
      if (menos) { cambiarCantidad(+menos.dataset.drawerMenos, leerCarrito()[+menos.dataset.drawerMenos].cantidad - 1); return; }
      const mas = e.target.closest("[data-drawer-mas]");
      if (mas) { cambiarCantidad(+mas.dataset.drawerMas, leerCarrito()[+mas.dataset.drawerMas].cantidad + 1); return; }
      const quitar = e.target.closest("[data-drawer-quitar]");
      if (quitar) { quitarLinea(+quitar.dataset.drawerQuitar); return; }

      const form = e.target.closest("#buscadorForm");
      if (form) e.preventDefault();
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "buscadorInput") buscar(e.target.value);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { cerrarDrawer(); cerrarBuscador(); $("#menuMovil")?.classList.remove("abierto"); document.body.style.overflow = ""; }
    });

    window.addEventListener("scroll", () => {
      $("#cabecera")?.classList.toggle("fija", window.scrollY > 12);
    }, { passive: true });

    document.addEventListener("submit", (e) => {
      if (e.target.id === "buscadorForm") { e.preventDefault(); return; }
      if (e.target.classList.contains("form-newsletter")) {
        e.preventDefault();
        const input = e.target.querySelector("input");
        if (input?.value.includes("@")) {
          toast("Gracias por suscribirte a KHC");
          input.value = "";
        } else toast("Introduce un correo válido");
      }
      if (e.target.id === "cuponForm") {
        e.preventDefault();
        const input = e.target.querySelector("input");
        const codigo = (input?.value || "").trim().toUpperCase();
        if (CUPONES[codigo]) {
          guardarCupon({ ...CUPONES[codigo], codigo });
          toast(`Cupón ${codigo} aplicado`);
          document.dispatchEvent(new CustomEvent("aura:cupon"));
        } else toast("Cupón no válido");
      }
    });
  }

  /* ---------- API pública ---------- */
  window.KHC = {
    SVG, NAV, CUPONES, UMBRAL_ENVIO, COSTO_ENVIO,
    leerCarrito, guardarCarrito, detalleCarrito, totales, anadirAlCarrito,
    cambiarCantidad, quitarLinea, vaciarCarrito, leerCupon, guardarCupon,
    leerFavs, alternarFav, abrirDrawer, cerrarDrawer, toast,
    tarjetaProducto, escapeHtml, categoriaNombre, buscar, actualizarContador,
  };

  /* ---------- Arranque ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderCabecera();
    renderPie();
    inyectarCapas();
    renderBuscador();
    renderMenuMovil();
    renderDrawer();
    actualizarContador();
    initEventos();
    initRevelar();
  });
})();
