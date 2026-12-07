const http = require('node:http');

const port = process.env.PORT || 3000;

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hello, Azure!</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f0f7ff; color: #12304c; font-family: system-ui, sans-serif; }
    main { max-width: 36rem; margin: 1.5rem; padding: 2.5rem; border-radius: 1rem; background: white; box-shadow: 0 12px 40px #12304c18; }
    h1 { color: #0078d4; font-size: clamp(2rem, 7vw, 3rem); margin: 0 0 1rem; }
    p { line-height: 1.6; }
  </style>
</head>
<body>
  <main>
    <h1>Hello, Azure!</h1>
    <p>Your Node.js web app is up and running.</p>
    <p>Edit <code>server.js</code> to make this page your own.</p>
  </main>
</body>
</html>`;

http.createServer((request, response) => {
  if (request.url !== '/') {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(page);
}).listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
