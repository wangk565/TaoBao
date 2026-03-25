const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

let authToken = '';
let testUserId = '';

async function testUserRegistration() {
  try {
    const response = await axios.post(`${BASE_URL}/users/register`, {
      username: 'testuser',
      password: 'password123',
      email: 'test@example.com'
    });
    
    console.log('✅ 用户注册成功:', response.data.message);
    authToken = response.data.token;
    testUserId = response.data.user.id;
    return true;
  } catch (error) {
    console.log('❌ 用户注册失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testUserLogin() {
  try {
    const response = await axios.post(`${BASE_URL}/users/login`, {
      username: 'testuser',
      password: 'password123'
    });
    
    console.log('✅ 用户登录成功:', response.data.message);
    authToken = response.data.token;
    return true;
  } catch (error) {
    console.log('❌ 用户登录失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetProfile() {
  try {
    const response = await axios.get(`${BASE_URL}/users/profile`, {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    });
    
    console.log('✅ 获取用户信息成功');
    return true;
  } catch (error) {
    console.log('❌ 获取用户信息失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetProducts() {
  try {
    const response = await axios.get(`${BASE_URL}/products`);
    
    console.log(`✅ 获取商品列表成功，共${response.data.products.length}个商品`);
    return true;
  } catch (error) {
    console.log('❌ 获取商品列表失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetProductById() {
  try {
    const response = await axios.get(`${BASE_URL}/products/1`);
    
    console.log(`✅ 获取商品详情成功: ${response.data.title}`);
    return true;
  } catch (error) {
    console.log('❌ 获取商品详情失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetCategories() {
  try {
    const response = await axios.get(`${BASE_URL}/products/categories`);
    
    console.log(`✅ 获取分类列表成功，共${response.data.length}个分类`);
    return true;
  } catch (error) {
    console.log('❌ 获取分类列表失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testAddToCart() {
  try {
    const response = await axios.post(`${BASE_URL}/cart/add`, {
      productId: 1,
      quantity: 1
    }, {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    });
    
    console.log('✅ 添加购物车成功:', response.data.message);
    return true;
  } catch (error) {
    console.log('❌ 添加购物车失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetCart() {
  try {
    const response = await axios.get(`${BASE_URL}/cart`, {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    });
    
    console.log(`✅ 获取购物车成功，共${response.data.items.length}个商品`);
    return true;
  } catch (error) {
    console.log('❌ 获取购物车失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testCreateOrder() {
  try {
    const response = await axios.post(`${BASE_URL}/orders`, {
      address: '测试地址',
      phone: '13800138000'
    }, {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    });
    
    console.log(`✅ 创建订单成功，订单号: ${response.data.order.orderNumber}`);
    return true;
  } catch (error) {
    console.log('❌ 创建订单失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function testGetOrders() {
  try {
    const response = await axios.get(`${BASE_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    });
    
    console.log(`✅ 获取订单列表成功，共${response.data.length}个订单`);
    return true;
  } catch (error) {
    console.log('❌ 获取订单列表失败:', error.response?.data?.message || error.message);
    return false;
  }
}

async function runAllTests() {
  console.log('开始API测试...\n');
  
  const tests = [
    { name: '用户注册', test: testUserRegistration },
    { name: '用户登录', test: testUserLogin },
    { name: '获取用户信息', test: testGetProfile },
    { name: '获取商品列表', test: testGetProducts },
    { name: '获取商品详情', test: testGetProductById },
    { name: '获取分类列表', test: testGetCategories },
    { name: '添加购物车', test: testAddToCart },
    { name: '获取购物车', test: testGetCart },
    { name: '创建订单', test: testCreateOrder },
    { name: '获取订单列表', test: testGetOrders }
  ];
  
  let passed = 0;
  let total = tests.length;
  
  for (const test of tests) {
    console.log(`测试: ${test.name}`);
    const success = await test.test();
    if (success) passed++;
    console.log('---');
  }
  
  console.log(`\n测试完成: ${passed}/${total} 测试通过`);
  
  if (passed === total) {
    console.log('🎉 所有测试通过！');
  } else {
    console.log('❌ 部分测试失败，请检查API实现');
  }
}

// 运行测试
runAllTests().catch(console.error);