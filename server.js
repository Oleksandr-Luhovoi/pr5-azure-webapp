const http = require('http');

const VERSION = 1;
const port = process.env.PORT || 8080;

function page() {
  return `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <title>Практична робота 5</title>
  <style>
    body { font-family: Arial, sans-serif; background: #eef3f8; color: #1b2a3a; margin: 0; }
    .card { max-width: 640px; margin: 60px auto; background: #fff; padding: 32px 40px;
            border-radius: 12px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
    h1 { color: #0067b8; margin-top: 0; }
    .ver { display: inline-block; background: #0067b8; color: #fff; padding: 4px 12px; border-radius: 6px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Веб-застосунок у Microsoft Azure</h1>
    <p>Практична робота № 5 з курсу «Теорія побудови та протоколи інфокомунікаційних мереж»</p>
    <p>Виконав: студент групи ТРІМ-11 Луговой О. О.</p>
    <p>Розгорнуто через Azure App Service з неперервним розгортанням із GitHub.</p>
    <p class="ver">Версія ${VERSION}</p>
    <p>Час відповіді сервера: ${new Date().toISOString()}</p>
  </div>
</body>
</html>`;
}

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(page());
}).listen(port, () => console.log('Server is running on port ' + port));
