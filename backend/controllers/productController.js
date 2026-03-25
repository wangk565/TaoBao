const storage = require('../utils/memoryStorage');

const getProducts = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.search = search;
    }
    
    const products = storage.findProducts(query);
    
    const total = products.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedProducts = products.slice(startIndex, endIndex);
    
    res.json({
      products: paginatedProducts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = storage.findProductById(id);
    
    if (!product) {
      return res.status(404).json({ message: '商品不存在' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = [...new Set(storage.findProducts().map(product => product.category))];
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: '服务器错误', error: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getCategories
};