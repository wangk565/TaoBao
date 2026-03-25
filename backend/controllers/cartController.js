const storage = require('../utils/memoryStorage');

const getCart = async (req, res) => {
  try {
    const cart = storage.findCartByUserId(req.user._id);
    
    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    res.json({
      items: cart.items,
      total
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    const product = storage.findProductById(productId);
    if (!product) {
      return res.status(404).json({ message: '商品不存在' });
    }
    
    if (product.stock< quantity) {
      return res.status(400).json({ message: '库存不足' });
    }
    
    let cart = storage.findCartByUserId(req.user._id);
    
    const existingItem = cart.items.find(item =>item.productId == product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId: product.id,
        quantity,
        price: product.price,
        title: product.title,
        image: product.image
      });
    }
    
    storage.saveCart(cart);
    
    res.json({ message: '添加购物车成功', cart });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    const cart = storage.findCartByUserId(req.user._id);
    
    const item = cart.items.find(item => item.productId == productId);
    if (!item) {
      return res.status(404).json({ message: '商品不在购物车中' });
    }
    
    item.quantity = quantity;
    
    storage.saveCart(cart);
    
    res.json({ message: '更新购物车成功', cart });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    
    let cart = storage.findCartByUserId(req.user._id);
    
    cart.items = cart.items.filter(item => item.productId != productId);
    
    storage.saveCart(cart);
    
    res.json({ message: '删除商品成功', cart });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const clearCart = async (req, res) => {
  try {
    let cart = storage.findCartByUserId(req.user._id);
    cart.items = [];
    storage.saveCart(cart);
    
    res.json({ message: '清空购物车成功' });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};