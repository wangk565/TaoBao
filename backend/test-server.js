const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: '测试服务器运行正常' });
});

app.get('/api/products', (req, res) => {
  res.json({ 
    products: [
      { id: 1, title: '测试商品', price: 999 }
    ],
    pagination: { page: 1, limit: 10, total: 1, pages: 1 }
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`测试服务器运行在端口 ${PORT}`);
});