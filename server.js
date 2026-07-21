const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = __dirname;
const preferredPort = Number(process.env.PORT || 8800);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4': 'video/mp4'
};

function localAddresses(port) {
  const items = [];
  for (const rows of Object.values(os.networkInterfaces())) {
    for (const item of rows || []) {
      if (item.family === 'IPv4' && !item.internal) items.push(`http://${item.address}:${port}/`);
    }
  }
  return items;
}

function start(port) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    const clean = path.normalize(urlPath).replace(/^([/\\])+/, '');
    const filePath = path.join(root, clean || 'index.html');
    if (!filePath.startsWith(root)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    fs.readFile(filePath, (error, data) => {
      if (error) {
        fs.readFile(path.join(root, 'index.html'), (fallbackError, fallbackData) => {
          if (fallbackError) { res.writeHead(404); res.end('Not found'); return; }
          res.writeHead(200, { 'Content-Type': mime['.html'], 'Cache-Control': 'no-store' });
          res.end(fallbackData);
        });
        return;
      }
      res.writeHead(200, { 'Content-Type': mime[path.extname(filePath).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(data);
    });
  });

  server.on('error', error => {
    if (error.code === 'EADDRINUSE') start(port + 1);
    else throw error;
  });

  server.listen(port, '0.0.0.0', () => {
    const info = { port, local: `http://localhost:${port}/`, lan: localAddresses(port), startedAt: new Date().toISOString() };
    fs.writeFileSync(path.join(root, '.server-info.json'), JSON.stringify(info, null, 2));
    console.log(JSON.stringify(info, null, 2));
  });
}

start(preferredPort);
