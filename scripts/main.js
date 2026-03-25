class ApiService {
    constructor() {
        this.baseURL = 'http://localhost:5000/api';
        this.token = localStorage.getItem('taobao_token');
    }

    async request(endpoint, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        const response = await fetch(`${this.baseURL}${endpoint}`, {
            ...options,
            headers
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || '请求失败');
        }

        return data;
    }

    async register(userData) {
        const response = await this.request('/users/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
        this.token = response.token;
        localStorage.setItem('taobao_token', this.token);
        localStorage.setItem('taobao_user', JSON.stringify(response.user));
        return response;
    }

    async login(credentials) {
        const response = await this.request('/users/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
        this.token = response.token;
        localStorage.setItem('taobao_token', this.token);
        localStorage.setItem('taobao_user', JSON.stringify(response.user));
        return response;
    }

    async getProfile() {
        return this.request('/users/profile');
    }

    async getProducts(filters = {}) {
        const queryParams = new URLSearchParams(filters).toString();
        const endpoint = queryParams ? `/products?${queryParams}` : '/products';
        return this.request(endpoint);
    }

    async getProductById(id) {
        return this.request(`/products/${id}`);
    }

    async getCategories() {
        return this.request('/products/categories');
    }

    async getCart() {
        return this.request('/cart');
    }

    async addToCart(productId, quantity = 1) {
        return this.request('/cart/add', {
            method: 'POST',
            body: JSON.stringify({ productId, quantity })
        });
    }

    async updateCartItem(productId, quantity) {
        return this.request('/cart/update', {
            method: 'PUT',
            body: JSON.stringify({ productId, quantity })
        });
    }

    async removeFromCart(productId) {
        return this.request(`/cart/remove/${productId}`, {
            method: 'DELETE'
        });
    }

    async clearCart() {
        return this.request('/cart/clear', {
            method: 'DELETE'
        });
    }

    async createOrder(orderData) {
        return this.request('/orders', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
    }

    async getOrders(status) {
        const queryParams = status ? `?status=${status}` : '';
        return this.request(`/orders${queryParams}`);
    }

    async getOrderById(id) {
        return this.request(`/orders/${id}`);
    }

    async updateOrderStatus(id, status) {
        return this.request(`/orders/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
    }
}

const api = new ApiService();

class TaoBaoApp {
    constructor() {
        this.currentUser = this.loadUser();
        this.currentCategory = null;
        this.searchQuery = '';
        this.init();
    }

    init() {
        this.loadProducts();
        this.setupEventListeners();
        this.updateCartCount();
        this.checkUserLogin();
    }

    loadUser() {
        const user = localStorage.getItem('taobao_user');
        return user ? JSON.parse(user) : null;
    }

    async loadProducts() {
        const productGrid = document.getElementById('product-grid');
        if (!productGrid) return;

        try {
            const filters = {};
            if (this.currentCategory) {
                filters.category = this.currentCategory;
            }
            if (this.searchQuery) {
                filters.search = this.searchQuery;
            }

            const response = await api.getProducts(filters);
            productGrid.innerHTML = response.products.map(product => this.createProductCard(product)).join('');
        } catch (error) {
            console.error('加载商品失败:', error);
            productGrid.innerHTML = '<p>加载商品失败，请稍后重试</p>';
        }
    }

    createProductCard(product) {
        return `
            <div class="product-card" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">¥${product.price}</div>
                    <div class="product-sales">已售 ${product.sales} 件</div>
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="app.viewProduct(${product.id})">查看详情</button>
                        <button class="btn btn-primary" onclick="app.addToCart(${product.id})">加入购物车</button>
                    </div>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        const searchBtn = document.getElementById('search-btn');
        const searchInput = document.getElementById('search-input');
        
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', () => this.searchProducts());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchProducts();
                }
            });
        }

        document.querySelectorAll('.category-item, .category-card').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const category = item.dataset.category;
                this.filterByCategory(category);
            });
        });
    }

    searchProducts() {
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            this.searchQuery = searchInput.value.trim();
            this.currentCategory = null;
            this.loadProducts();
        }
    }

    filterByCategory(category) {
        this.currentCategory = category;
        this.searchQuery = '';
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.value = '';
        }
        this.loadProducts();
    }

    async viewProduct(productId) {
        try {
            const product = await api.getProductById(productId);
            localStorage.setItem('viewingProduct', JSON.stringify(product));
            window.location.href = `product.html?id=${productId}`;
        } catch (error) {
            console.error('获取商品详情失败:', error);
            this.showToast('获取商品详情失败');
        }
    }

    async addToCart(productId) {
        if (!this.currentUser) {
            window.location.href = 'login.html';
            return;
        }

        try {
            await api.addToCart(productId);
            this.updateCartCount();
            this.showToast('商品已加入购物车');
            
            // 如果当前在购物车页面，重新加载购物车数据
            if (window.location.pathname.includes('cart.html')) {
                if (typeof loadCart === 'function') {
                    await loadCart();
                }
            }
        } catch (error) {
            console.error('添加购物车失败:', error);
            this.showToast('添加购物车失败');
        }
    }

    async updateCartCount() {
        if (!this.currentUser) {
            const cartCount = document.getElementById('cart-count');
            if (cartCount) {
                cartCount.textContent = '0';
            }
            return;
        }

        try {
            const cart = await api.getCart();
            const cartCount = document.getElementById('cart-count');
            if (cartCount) {
                const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
                cartCount.textContent = totalItems;
            }
        } catch (error) {
            console.error('获取购物车失败:', error);
        }
    }

    checkUserLogin() {
        const loginLink = document.getElementById('login-link');
        if (loginLink && this.currentUser) {
            loginLink.innerHTML = `
                <i class="fas fa-user"></i>
                <span>${this.currentUser.username}</span>
            `;
            loginLink.href = 'user.html';
        }
    }

    showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #333;
            color: white;
            padding: 12px 20px;
            border-radius: 4px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
            style.remove();
        }, 3000);
    }
}

const app = new TaoBaoApp();

async function login(username, password) {
    try {
        const response = await api.login({ username, password });
        window.location.href = 'index.html';
        return true;
    } catch (error) {
        console.error('登录失败:', error);
        return false;
    }
}

async function register(username, password, email) {
    try {
        const response = await api.register({ username, password, email });
        window.location.href = 'index.html';
        return true;
    } catch (error) {
        console.error('注册失败:', error);
        return false;
    }
}

function logout() {
    localStorage.removeItem('taobao_token');
    localStorage.removeItem('taobao_user');
    window.location.href = 'index.html';
}

async function clearCart() {
    try {
        await api.clearCart();
        window.location.reload();
    } catch (error) {
        console.error('清空购物车失败:', error);
    }
}

async function removeFromCart(productId) {
    try {
        await api.removeFromCart(productId);
        window.location.reload();
    } catch (error) {
        console.error('删除商品失败:', error);
    }
}

async function updateQuantity(productId, change) {
    const cartItem = document.querySelector(`[data-product-id="${productId}"]`);
    if (!cartItem) return;

    const quantityElement = cartItem.querySelector('.quantity-input');
    if (!quantityElement) return;

    let newQuantity = parseInt(quantityElement.value) + change;
    if (newQuantity<= 0) {
        return removeFromCart(productId);
    }

    try {
        await api.updateCartItem(productId, newQuantity);
        window.location.reload();
    } catch (error) {
        console.error('更新数量失败:', error);
    }
}

async function calculateTotal() {
    try {
        const cart = await api.getCart();
        return cart.total;
    } catch (error) {
        console.error('计算总价失败:', error);
        return 0;
    }
}