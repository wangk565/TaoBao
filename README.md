# 淘宝商城全栈项目

## 项目概述

淘宝商城是一个基于Node.js和Express.js开发的全栈电商平台，提供完整的用户注册登录、商品浏览、购物车管理、订单处理等功能。项目采用模块化设计，前后端分离架构，支持JWT认证和内存存储，可轻松扩展为MongoDB等持久化存储。

## 功能特性

### 🎯 核心功能

#### 用户管理
- 用户注册与登录
- JWT Token认证
- 用户信息管理
- 密码安全加密存储

#### 商品管理
- 商品分类展示（8个分类，共78个商品）
- 商品搜索功能
- 商品详情页展示
- 库存和销量管理

#### 购物车系统
- 添加/删除/更新购物车商品
- 购物车数量统计
- 购物车总价计算

#### 订单系统
- 订单创建与管理
- 订单状态自动更新（待发货→待收货自动转换）
- 订单状态变更日志记录
- 用户确认收货功能

#### 界面设计
- 响应式设计，支持移动端和桌面端
- 统一的按钮样式和交互效果
- 清晰的状态提示和错误处理

### 🛡️ 安全特性

- JWT Token认证机制
- 密码bcrypt加密存储
- 跨域资源共享(CORS)配置
- 输入验证和错误处理

## 技术栈

### 前端技术
- **HTML5** - 页面结构
- **CSS3** - 样式和响应式设计
- **JavaScript** - 前端交互逻辑
- **Font Awesome** - 图标库

### 后端技术
- **Node.js** - JavaScript运行环境
- **Express.js** - Web框架
- **JWT** - 用户认证
- **bcryptjs** - 密码加密
- **内存存储** - 临时数据存储（可扩展为MongoDB）

### 开发工具
- **Git** - 版本控制
- **npm** - 包管理器
- **Postman** - API测试（推荐）

## 安装与配置

### 环境要求
- Node.js 18.x 或更高版本
- npm 6.x 或更高版本

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/wangk565/TaoBao.git
cd TaoBao
```

2. **安装依赖**
```bash
cd backend
npm install
```

3. **配置环境变量**
```bash
# 创建 .env 文件（已存在）
# 配置内容：
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/taobao
# JWT_SECRET=your_jwt_secret_key_here
# NODE_ENV=development
# USE_MEMORY_STORAGE=true
```

4. **启动服务**
```bash
node index.js
# 或使用 PM2 管理进程
npm install -g pm2
pm2 start index.js --name taobao-server
```

5. **访问应用**
- 前端页面：http://localhost:5000
- API接口：http://localhost:5000/api

## 使用指南

### 用户操作流程

#### 1. 注册与登录
- 访问 http://localhost:5000/register.html 注册新用户
- 访问 http://localhost:5000/login.html 登录
- 登录成功后自动跳转到首页

#### 2. 浏览商品
- 在首页浏览商品列表
- 使用搜索框搜索商品
- 点击商品卡片查看详情

#### 3. 购物车操作
- 点击"加入购物车"按钮添加商品
- 访问 http://localhost:5000/cart.html 管理购物车
- 修改商品数量或删除商品

#### 4. 下单流程
- 在购物车页面点击"去结算"
- 填写收货地址和联系方式
- 选择支付方式并提交订单

#### 5. 订单管理
- 访问 http://localhost:5000/order.html 查看订单
- 订单状态自动流转：待付款→待发货→待收货→已完成
- 待收货状态下可点击"确认收货"

### 管理员操作（可选）
项目暂未实现管理员后台，所有功能面向普通用户。

## API文档

### 用户相关API

#### POST /api/users/register
注册新用户
```json
{
  "username": "用户名",
  "password": "密码",
  "email": "邮箱"
}
```

#### POST /api/users/login
用户登录
```json
{
  "username": "用户名",
  "password": "密码"
}
```

#### GET /api/users/profile
获取用户信息（需要JWT认证）

### 商品相关API

#### GET /api/products
获取商品列表，支持分类筛选
- 查询参数：`?category=electronics`

#### GET /api/products/:id
获取商品详情

#### GET /api/products/categories
获取商品分类列表

### 购物车相关API

#### GET /api/cart
获取购物车内容（需要JWT认证）

#### POST /api/cart/add
添加商品到购物车
```json
{
  "productId": 1,
  "quantity": 1
}
```

#### PUT /api/cart/update
更新购物车商品数量
```json
{
  "productId": 1,
  "quantity": 2
}
```

#### DELETE /api/cart/remove/:productId
从购物车删除商品

#### DELETE /api/cart/clear
清空购物车

### 订单相关API

#### POST /api/orders
创建订单
```json
{
  "address": "收货地址",
  "phone": "联系电话"
}
```

#### GET /api/orders
获取订单列表（需要JWT认证）

#### GET /api/orders/:id
获取订单详情

#### PUT /api/orders/:id/status
更新订单状态
```json
{
  "status": "待发货"
}
```

## 项目结构

```
TaoBao/
├── backend/                  # 后端代码
│   ├── controllers/         # 控制器
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── userController.js
│   ├── middleware/          # 中间件
│   │   └── auth.js          # JWT认证中间件
│   ├── models/              # 数据模型
│   │   ├── Cart.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/              # 路由定义
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   ├── utils/               # 工具函数
│   │   └── memoryStorage.js # 内存存储
│   ├── test/               # 测试文件
│   │   └── api.test.js     # API测试
│   ├── index.js           # 应用入口
│   ├── package.json       # 项目配置
│   └── .env               # 环境变量
├── data/                  # 数据文件
│   └── products.js        # 商品数据
├── scripts/               # 前端脚本
│   └── main.js            # 主脚本文件
├── styles/                # 样式文件
│   └── main.css           # 主样式文件
├── *.html                 # 前端页面文件
├── API文档.md             # API文档
├── 部署说明.md            # 部署说明
└── README.md             # 项目说明文档
```

## 故障排除

### 常见问题

1. **端口被占用**
```bash
# 查找占用端口的进程
netstat -ano | findstr :5000
# 终止进程
taskkill /F /PID <进程ID>
```

2. **依赖安装失败**
```bash
# 清理npm缓存
npm cache clean --force
# 重新安装依赖
npm install
```

3. **JWT认证失败**
- 检查token是否过期
- 确认请求头中是否正确携带Authorization: Bearer <token>

4. **订单状态不更新**
- 检查定时任务是否正常运行
- 查看服务器日志确认错误信息

## 贡献规范

欢迎贡献代码！请遵循以下规范：

1. Fork本仓库
2. 创建特性分支：`git checkout -b feature/AmazingFeature`
3. 提交更改：`git commit -m 'Add some AmazingFeature'`
4. 推送到分支：`git push origin feature/AmazingFeature`
5. 创建Pull Request

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 联系方式

- **项目地址**: https://github.com/wangk565/TaoBao
- **作者**: wangk565
- **邮箱**: 1534043145@qq.com

## 更新日志

### v1.0.0 (2026-03-25)
- ✅ 完成基础电商功能开发
- ✅ 实现用户认证系统
- ✅ 添加商品管理功能
- ✅ 实现购物车和订单系统
- ✅ 添加订单状态自动更新机制
- ✅ 统一全站按钮样式
- ✅ 完成API文档编写
- ✅ 添加部署说明

---

**注意**: 本项目为学习和演示目的开发，生产环境使用前请进行充分测试和安全加固。