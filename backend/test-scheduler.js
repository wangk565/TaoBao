const storage = require('./utils/memoryStorage');

// 修改定时任务时间为测试用（3秒）
const originalScheduleOrderDelivery = storage.scheduleOrderDelivery;
storage.scheduleOrderDelivery = function(orderId) {
    const deliveryTime = Date.now() + 3000; // 测试用，3秒后
    this.pendingOrders.set(orderId, deliveryTime);
    console.log(`订单 ${orderId} 将在3秒后自动发货（测试模式）`);
};

// 测试定时任务功能
async function testOrderScheduler() {
    console.log('开始测试订单自动发货功能...');
    
    // 创建一个测试用户
    const user = storage.createUser({
        username: 'testuser',
        password: 'password123',
        email: 'test@example.com'
    });
    
    // 创建一个测试订单，状态为"待付款"
    const order = storage.createOrder({
        userId: user._id,
        orderNumber: 'TEST' + Date.now(),
        items: [
            {
                productId: 1,
                quantity: 1,
                price: 100,
                title: '测试商品',
                image: 'test.jpg'
            }
        ],
        totalAmount: 100,
        address: '测试地址',
        phone: '13800138000',
        status: '待付款'
    });
    
    console.log(`创建订单: ${order._id}, 状态: ${order.status}`);
    
    // 更新订单状态为"待发货"（模拟用户付款）
    console.log('更新订单状态为待发货...');
    const updatedOrder = storage.updateOrder(order._id, { status: '待发货' }, 'user', '用户付款');
    
    console.log(`订单 ${order._id} 状态: ${updatedOrder.status}`);
    console.log(`当前待处理订单数量: ${storage.pendingOrders.size}`);
    
    // 等待订单自动发货
    console.log('等待订单自动发货...');
    
    setTimeout(() => {
        const finalOrder = storage.findOrderById(order._id);
        console.log(`订单 ${order._id} 最终状态: ${finalOrder.status}`);
        console.log(`状态历史: ${JSON.stringify(finalOrder.statusHistory, null, 2)}`);
        
        if (finalOrder.status === '待收货') {
            console.log('✅ 测试成功：订单已自动发货');
        } else {
            console.log('❌ 测试失败：订单状态未更新');
        }
        
        console.log('测试完成');
    }, 4000); // 4秒后检查
}

// 运行测试
testOrderScheduler();
