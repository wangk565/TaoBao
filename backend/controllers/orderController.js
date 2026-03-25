const storage = require('../utils/memoryStorage');

const generateOrderNumber = () => {
  return Date.now().toString() + Math.floor(Math.random() * 1000).toString();
};

const createOrder = async (req, res) => {
  try {
    const { address, phone } = req.body;
    
    const cart = storage.findCartByUserId(req.user._id);
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: '购物车为空' });
    }
    
    const orderNumber = generateOrderNumber();
    const totalAmount = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const order = storage.createOrder({
      userId: req.user._id,
      orderNumber,
      items: cart.items,
      totalAmount,
      address,
      phone,
      status: '待付款'
    });
    
    for (const item of cart.items) {
      const product = storage.findProductById(item.productId);
      if (product) {
        storage.updateProduct(item.productId, { 
          sales: product.sales + item.quantity, 
          stock: product.stock - item.quantity 
        });
      }
    }
    
    cart.items = [];
    storage.saveCart(cart);
    
    res.json({ message: '订单创建成功', order });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const { status } = req.query;
    
    const orders = storage.findOrdersByUserId(req.user._id, status);
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = storage.findOrderById(id);
    
    if (!order || order.userId != req.user._id) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const order = storage.findOrderById(id);
    
    if (!order || order.userId != req.user._id) {
      return res.status(404).json({ message: '订单不存在' });
    }
    
    // 状态流转验证
    const validStatusTransitions = {
      '待付款': ['待发货', '已取消'],
      '待发货': [], // 只能通过定时任务自动变为待收货
      '待收货': ['已完成'],
      '已完成': [],
      '已取消': []
    };
    
    if (!validStatusTransitions[order.status]?.includes(status)) {
      return res.status(400).json({ 
        message: `订单状态无法从 ${order.status} 变更为 ${status}` 
      });
    }
    
    const operator = req.user.username || 'user';
    const note = `用户操作：${order.status} -> ${status}`;
    
    const updatedOrder = storage.updateOrder(id, { status }, operator, note);
    
    res.json({ message: '订单状态更新成功', order: updatedOrder });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus
};