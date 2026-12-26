
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const server = http.createServer((req, res) => {
  if (req.url === "/api/salud") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      ok: true,
      tienda: "Mercado Mixto"
    }));
  }

  if (req.url === "/" || req.url === "/index.html") {
    const file = path.join(PUBLIC_DIR, "index.html");

    fs.readFile(file, (error, content) => {
      if (error) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("No se encontró la página de Mercado Mixto.");
      }

      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(content);
    });

    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("No encontrado");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Mercado Mixto funcionando en el puerto ${PORT}`);
});
