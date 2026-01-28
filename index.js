const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Sample App</title>
      <style>
        body { font-family: system-ui; max-width: 600px; margin: 50px auto; padding: 20px; }
        h1 { color: #2563eb; }
        code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; }
      </style>
    </head>
    <body>
      <h1>Sample App on apps.quickable.co</h1>
      <p>This app was deployed via the <strong>Provisioner</strong>.</p>
      <p>Environment: <code>${process.env.NODE_ENV || 'development'}</code></p>
      <p>Hostname: <code>${require('os').hostname()}</code></p>
      <p>Health check: <a href="/health">/health</a></p>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
