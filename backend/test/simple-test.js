const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testServer() {
  try {
    console.log('测试服务器连接...');
    
    const response = await axios.get(`${BASE_URL}/products`);
    
    console.log('✅ 服务器连接成功');
    console.log('商品数量:', response.data.products.length);
    console.log('第一个商品:', response.data.products[0].title);
    
  } catch (error) {
    console.log('❌ 服务器连接失败');
    console.log('错误详情:', error.message);
    if (error.response) {
      console.log('响应状态:', error.response.status);
      console.log('响应数据:', error.response.data);
    }
  }
}

testServer();