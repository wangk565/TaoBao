# 淘宝商城后端API文档

## 项目概述

这是一个基于Node.js + Express.js开发的电子商务网站后端系统，提供完整的用户认证、商品管理、购物车和订单管理功能。

## 技术栈

- **后端框架**: Node.js + Express.js
- **数据存储**: 内存存储（可扩展为MongoDB）
- **认证**: JWT Token认证
- **数据加密**: bcryptjs

## API接口列表

### 用户管理

| 接口 | 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|------|
| 用户注册 | POST | `/api/users/register` | 用户注册 | 无需 |
| 用户登录 | POST | `/api/users/login` | 用户登录 | 无需 |
| 获取用户信息 | GET | `/api/users/profile` | 获取当前用户信息 | 需要 |

#### 用户注册

请求体:
```json
{
    "username": "用户名",
    "password": "密码",
    "email": "邮箱地址",
    "phone": "电话号码",
    "address": "收货地址"
}
```

响应:
```json
{
    "message": "注册成功",
    "token": "JWT令牌",
    "user": {
        "id": 1,
        "username": "用户名",
        "email": "邮箱地址"
    }
}
```

#### 用户登录

请求体:
```json
{
    "username": "用户名",
    "password": "密码"
}
```

响应:
```json
{
    "message": "登录成功",
    "token": "JWT令牌",
    "user": {
        "id": 1,
        "username": "用户名",
        "email": "邮箱地址"
    }
}
```

### 商品管理

| 接口 | 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|------|
| 获取商品列表 | GET | `/api/products` | 获取商品列表，支持分页和筛选 | 无需 |
| 获取商品详情 | GET | `/api/products/:id` | 获取指定商品的详细信息 | 无需 |
| 获取分类列表 | GET | `/api/products/categories` | 获取所有商品分类 | 无需 |

#### 获取商品列表

查询参数:
- `category`: 分类筛选
- `search`: 搜索关键词
- `page`: 页码（默认1）
- `limit`: 每页数量（默认10）

响应:
```json
{
    "products": [
        {
            "id": 1,
            "title": "商品标题",
            "price": 999,
            "sales": 100,
            "stock": 50,
            "category": "electronics",
            "image": "图片URL",
            "description": "商品描述"
        }
    ],
    "pagination": {
        "page": 1,
        "limit": 10,
        "total": 35,
        "pages": 4
    }
}
```

### 购物车管理

| 接口 | 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|------|
| 获取购物车 | GET | `/api/cart` | 获取当前用户购物车 | 需要 |
| 添加商品到购物车 | POST | `/api/cart/add` | 添加商品到购物车 | 需要 |
| 更新购物车商品数量 | PUT | `/api/cart/update` | 更新购物车中商品数量 | 需要 |
| 从购物车删除商品 | DELETE | `/api/cart/remove/:productId` | 从购物车删除指定商品 | 需要 |
| 清空购物车 | DELETE | `/api/cart/clear` | 清空购物车 | 需要 |

#### 添加商品到购物车

请求体:
```json
{
    "productId": 1,
    "quantity": 1
}
```

响应:
```json
{
    "message": "添加购物车成功",
    "cart": {
        "_id": 1,
        "userId": 1,
        "items": [
            {
                "productId": 1,
                "quantity": 1,
                "price": 999,
                "title": "商品标题",
                "image": "图片URL"
            }
        ]
    }
}
```

### 订单管理

| 接口 | 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|------|
| 创建订单 | POST | `/api/orders` | 创建新订单 | 需要 |
| 获取订单列表 | GET | `/api/orders` | 获取用户订单列表 | 需要 |
| 获取订单详情 | GET | `/api/orders/:id` | 获取指定订单详情 | 需要 |
| 更新订单状态 | PUT | `/api/orders/:id/status` | 更新订单状态 | 需要 |

#### 创建订单

请求体:
```json
{
    "address": "收货地址",
    "phone": "联系电话"
}
```

响应:
```json
{
    "message": "订单创建成功",
    "order": {
        "_id": 1,
        "orderNumber": "1234567890123",
        "userId": 1,
        "items": [
            {
                "productId": 1,
                "quantity": 1,
                "price": 999,
                "title": "商品标题",
                "image": "图片URL"
            }
        ],
        "totalAmount": 999,
        "status": "待付款",
        "address": "收货地址",
        "phone": "联系电话",
        "createdAt": "2024-01-01T12:00:00.000Z"
    }
}
```

## 认证方式

所有需要认证的接口都需要在请求头中添加:
```
Authorization: Bearer JWT_TOKEN
```

JWT Token有效期为7天。

## 错误处理

API返回的错误格式:
```json
{
    "message": "错误描述"
}
```

常见错误状态码:
- 400: 请求参数错误
- 401: 未授权访问
- 404: 资源不存在
- 500: 服务器内部错误

## 数据模型

### 用户(User)
- `_id`: 用户ID
- `username`: 用户名
- `password`: 加密密码
- `email`: 邮箱地址
- `phone`: 电话号码
- `address`: 收货地址
- `createdAt`: 创建时间

### 商品(Product)
- `id`: 商品ID
- `title`: 商品标题
- `price`: 售价
- `costPrice`: 成本价
- `sales`: 销量
- `stock`: 库存
- `category`: 分类
- `image`: 图片URL
- `description`: 商品描述
- `specifications`: 商品规格
- `status`: 状态（上架/下架）

### 购物车(Cart)
- `_id`: 购物车ID
- `userId`: 用户ID
- `items`: 购物车商品列表
- `updatedAt`: 更新时间

### 订单(Order)
- `_id`: 订单ID
- `orderNumber`: 订单号
- `userId`: 用户ID
- `items`: 订单商品列表
- `totalAmount`: 总金额
- `status`: 订单状态
- `address`: 收货地址
- `phone`: 联系电话
- `createdAt`: 创建时间
- `updatedAt`: 更新时间