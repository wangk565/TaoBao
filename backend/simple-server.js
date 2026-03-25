const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: '服务器运行正常' }));
});

server.listen(5000, () => {
  console.log('服务器运行在端口 5000');
});

server.on('error', (error) => {
  console.error('服务器错误:', error);
});