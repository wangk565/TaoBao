// 商品分类统计脚本
const fs = require('fs');

// 读取商品数据文件
const productsFile = fs.readFileSync('../data/products.js', 'utf8');

// 简单的统计方法：按分类计数
const categoryCount = {};
const categoryValue = {};

// 定义分类映射
const categories = [
    { id: "electronics", name: "数码电器" },
    { id: "clothing", name: "服装鞋包" },
    { id: "beauty", name: "美妆护肤" },
    { id: "food", name: "食品生鲜" },
    { id: "home", name: "家居家装" },
    { id: "sports", name: "运动户外" },
    { id: "books", name: "图书音像" },
    { id: "toys", name: "玩具乐器" }
];

// 初始化统计对象
categories.forEach(category => {
    categoryCount[category.id] = 0;
    categoryValue[category.id] = 0;
});

// 简单的正则表达式匹配商品数量
const productMatches = productsFile.match(/category:\s*"([^"]+)"/g);
if (productMatches) {
    productMatches.forEach(match => {
        const categoryId = match.match(/"([^"]+)"/)[1];
        if (categoryCount[categoryId] !== undefined) {
            categoryCount[categoryId]++;
        }
    });
}

// 计算每个分类的商品数量
console.log('=== 商品分类统计报告 ===\n');

categories.forEach(category => {
    console.log(`分类名称: ${category.name}`);
    console.log(`商品数量: ${categoryCount[category.id]}`);
    console.log('------------------------');
});

// 计算总数
const totalProducts = Object.values(categoryCount).reduce((sum, count) => sum + count, 0);
console.log('\n=== 总体统计 ===');
console.log(`商品总数: ${totalProducts}`);
console.log(`分类数量: ${categories.length}`);
console.log(`平均每个分类商品数: ${(totalProducts / categories.length).toFixed(1)}`);
