/* KHC Online · Servidor estático sin dependencias.
   Uso: node server.js  (http://localhost:3000) */
const http = require("http");
const fs = require("fs");
const path = require("path");

const RAIZ = __dirname;
const PUERTO = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const servidor = http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split("?")[0]);
  if (url === "/") url = "/index.html";

  // evita salir de la carpeta del proyecto
  const ruta = path.normalize(path.join(RAIZ, url));
  if (!ruta.startsWith(RAIZ)) {
    res.writeHead(403); res.end("Prohibido"); return;
  }

  fs.stat(ruta, (err, stat) => {
    if (err || !stat.isFile()) {
      // páginas sin extensión -> .html
      const conHtml = ruta + ".html";
      if (fs.existsSync(conHtml) && fs.statSync(conHtml).isFile()) {
        return servir(conHtml, res);
      }
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return res.end("<h1>404 — KHC Online</h1><p><a href='/'>Volver al inicio</a></p>");
    }
    servir(ruta, res);
  });
});

function servir(ruta, res) {
  const ext = path.extname(ruta).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  fs.createReadStream(ruta).pipe(res);
}

servidor.listen(PUERTO, HOST, () => {
  console.log(`KHC Online activo en http://${HOST}:${PUERTO}`);
});
