// Servidor estático mínimo para los tests (sin dependencias).
// Uso: node server.js [carpeta] [puerto]   · por defecto ../prototype en el puerto 4173
// Imita lo esencial de Vercel: index.html en «/», tipos MIME y las rutas /nx/* del proxy de PostHog
// responden 404 (en local no hay proxy; el prototipo tiene que seguir funcionando igual).
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, process.argv[2] || process.env.NIDO_ROOT || '../prototype');
const port = Number(process.argv[3] || process.env.NIDO_PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.woff': 'font/woff', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };

http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  });
}).listen(port, () => console.log('Sirviendo ' + root + ' en http://localhost:' + port));
