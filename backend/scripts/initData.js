const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const products = [
    {
        id: 1,
        title: "iPhone 17 Pro Max 256GB",
        price: 8999,
        costPrice: 7500,
        sales: 1258,
        stock: 150,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPhone%2017%20Pro%20Max%20smartphone&image_size=square",
        description: "全新iPhone 17 Pro Max，搭载最新A19芯片，6.7英寸超视网膜XDR显示屏，支持5G网络，256GB存储空间。",
        specifications: {
            color: ["深空黑", "银色", "金色", "钛金属"],
            storage: ["128GB", "256GB", "512GB", "1TB"]
        },
        status: "上架"
    },
    {
        id: 2,
        title: "AirPods Pro 第二代",
        price: 1999,
        costPrice: 1500,
        sales: 2345,
        stock: 300,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AirPods%20Pro%20earbuds&image_size=square",
        description: "主动降噪功能，自适应音频，个性化空间音频，续航时间长达30小时。",
        specifications: {
            color: ["白色"]
        },
        status: "上架"
    },
    {
        id: 3,
        title: "MacBook Pro 14英寸",
        price: 14999,
        costPrice: 12000,
        sales: 892,
        stock: 80,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%20laptop&image_size=square",
        description: "M3芯片，14英寸Liquid视网膜XDR显示屏，16GB内存，512GB SSD存储。",
        specifications: {
            color: ["深空灰", "银色"],
            memory: ["16GB", "32GB", "64GB"],
            storage: ["512GB", "1TB", "2TB"]
        },
        status: "上架"
    },
    {
        id: 4,
        title: "Nike Air Jordan 1",
        price: 1299,
        costPrice: 800,
        sales: 3456,
        stock: 200,
        category: "clothing",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nike%20Air%20Jordan%201%20sneakers&image_size=square",
        description: "经典Air Jordan 1篮球鞋，优质皮革材质，舒适缓震，时尚百搭。",
        specifications: {
            color: ["黑红", "白蓝", "全白", "全黑"],
            size: ["38", "39", "40", "41", "42", "43", "44"]
        },
        status: "上架"
    },
    {
        id: 5,
        title: "Adidas Ultra Boost",
        price: 1099,
        costPrice: 650,
        sales: 2876,
        stock: 180,
        category: "clothing",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Adidas%20Ultra%20Boost%20running%20shoes&image_size=square",
        description: "BOOST中底科技，Primeknit编织鞋面，提供卓越的缓震和透气性。",
        specifications: {
            color: ["黑色", "白色", "灰色", "蓝色"],
            size: ["38", "39", "40", "41", "42", "43", "44", "45"]
        },
        status: "上架"
    },
    {
        id: 6,
        title: "New Balance 574",
        price: 799,
        costPrice: 450,
        sales: 1987,
        stock: 250,
        category: "clothing",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=New%20Balance%20574%20casual%20shoes&image_size=square",
        description: "复古休闲鞋，舒适EVA中底，优质麂皮和网眼鞋面，经典百搭款式。",
        specifications: {
            color: ["灰色", "黑色", "海军蓝", "酒红色"],
            size: ["38", "39", "40", "41", "42", "43"]
        },
        status: "上架"
    },
    {
        id: 7,
        title: "SK-II神仙水精华液",
        price: 1560,
        costPrice: 900,
        sales: 4567,
        stock: 500,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=SK-II%20facial%20treatment%20essence&image_size=square",
        description: "含有90%以上PITERA™精华，改善肌肤纹理，提亮肤色，保湿修护。",
        specifications: {
            volume: ["75ml", "160ml", "230ml"]
        },
        status: "上架"
    },
    {
        id: 8,
        title: "雅诗兰黛小棕瓶精华",
        price: 850,
        costPrice: 500,
        sales: 3245,
        stock: 400,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Estee%20Lauder%20Advanced%20Night%20Repair&image_size=square",
        description: "夜间修护精华，含多种抗氧化成分，改善肌肤弹性，减少细纹。",
        specifications: {
            volume: ["30ml", "50ml", "75ml"]
        },
        status: "上架"
    },
    {
        id: 9,
        title: "兰蔻小黑瓶精华",
        price: 780,
        costPrice: 450,
        sales: 2890,
        stock: 350,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lancome%20Advanced%20Genifique%20serum&image_size=square",
        description: "肌底精华液，促进肌肤吸收，改善肤质，增强肌肤抵抗力。",
        specifications: {
            volume: ["30ml", "50ml"]
        },
        status: "上架"
    },
    {
        id: 10,
        title: "海底捞自热火锅",
        price: 39.9,
        costPrice: 25,
        sales: 5678,
        stock: 2000,
        category: "food",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Haidilao%20self-heating%20hotpot&image_size=square",
        description: "正宗川味火锅，麻辣鲜香，食材丰富，方便快捷，随时随地享受美味。",
        specifications: {
            flavor: ["麻辣味", "番茄味", "清汤味", "菌汤味"],
            weight: ["400g"]
        },
        status: "上架"
    },
    {
        id: 11,
        title: "三只松鼠坚果礼盒",
        price: 158,
        costPrice: 90,
        sales: 3456,
        stock: 800,
        category: "food",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mixed%20nuts%20gift%20box&image_size=square",
        description: "精选多种坚果，营养丰富，品质保证，送礼自用两相宜。",
        specifications: {
            weight: ["1.5kg", "2.0kg"],
            nuts: ["开心果", "夏威夷果", "碧根果", "腰果", "杏仁"]
        },
        status: "上架"
    },
    {
        id: 12,
        title: "格力空调1.5匹",
        price: 2999,
        costPrice: 2200,
        sales: 1234,
        stock: 100,
        category: "home",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Gree%20air%20conditioner&image_size=square",
        description: "变频节能，快速冷暖，静音运行，智能控制，打造舒适家居环境。",
        specifications: {
            type: ["壁挂式", "立式"],
            power: ["1.5匹", "2匹", "3匹"]
        },
        status: "上架"
    },
    {
        id: 13,
        title: "小米扫地机器人",
        price: 1699,
        costPrice: 1200,
        sales: 2345,
        stock: 150,
        category: "home",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiaomi%20robot%20vacuum%20cleaner&image_size=square",
        description: "激光导航，智能规划路径，强力清扫，APP远程控制，解放双手。",
        specifications: {
            model: ["基础版", "Pro版", "Ultra版"]
        },
        status: "上架"
    },
    {
        id: 14,
        title: "华为运动手表",
        price: 899,
        costPrice: 600,
        sales: 1876,
        stock: 200,
        category: "sports",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Huawei%20smart%20watch&image_size=square",
        description: "运动健康监测，心率监测，睡眠分析，多种运动模式，长续航。",
        specifications: {
            color: ["黑色", "蓝色", "粉色"],
            size: ["42mm", "46mm"]
        },
        status: "上架"
    },
    {
        id: 15,
        title: "羽毛球拍套装",
        price: 299,
        costPrice: 180,
        sales: 1567,
        stock: 300,
        category: "sports",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=badminton%20rackets%20set&image_size=square",
        description: "碳纤维材质，轻量化设计，弹性好，适合业余和专业选手使用。",
        specifications: {
            type: ["进攻型", "防守型", "全能型"],
            weight: ["3U", "4U", "5U"]
        },
        status: "上架"
    },
    {
        id: 16,
        title: "索尼WH-1000XM5无线降噪耳机",
        price: 2999,
        costPrice: 2100,
        sales: 890,
        stock: 120,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sony%20WH-1000XM5%20wireless%20headphones&image_size=square",
        description: "业界领先的降噪技术，30小时续航，高解析度音频，舒适佩戴体验。",
        specifications: {
            color: ["黑色", "银色"],
            connectivity: ["蓝牙5.2", "NFC"]
        },
        status: "上架"
    },
    {
        id: 17,
        title: "任天堂Switch OLED版",
        price: 2099,
        costPrice: 1600,
        sales: 1567,
        stock: 180,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nintendo%20Switch%20OLED%20gaming%20console&image_size=square",
        description: "7英寸OLED屏幕，64GB存储，增强音效，更持久的电池续航。",
        specifications: {
            color: ["白色", "霓虹蓝/红"],
            storage: ["64GB"]
        },
        status: "上架"
    },
    {
        id: 18,
        title: "Apple Watch Series 9",
        price: 3199,
        costPrice: 2400,
        sales: 1234,
        stock: 150,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20Watch%20Series%209&image_size=square",
        description: "双指互点手势，精确查找iPhone，全天候视网膜显示屏，健康监测功能。",
        specifications: {
            color: ["午夜色", "星光色", "银色", "红色"],
            size: ["41mm", "45mm"],
            material: ["铝金属", "不锈钢"]
        },
        status: "上架"
    },
    {
        id: 19,
        title: "优衣库男士纯棉T恤",
        price: 79,
        costPrice: 40,
        sales: 8900,
        stock: 5000,
        category: "clothing",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Uniqlo%20men%20cotton%20t-shirt&image_size=square",
        description: "100%纯棉材质，柔软舒适，经典百搭，适合日常穿着。",
        specifications: {
            color: ["白色", "黑色", "灰色", "海军蓝", "酒红色"],
            size: ["S", "M", "L", "XL", "XXL"]
        },
        status: "上架"
    },
    {
        id: 20,
        title: "ZARA女士连衣裙",
        price: 299,
        costPrice: 150,
        sales: 3456,
        stock: 1200,
        category: "clothing",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ZARA%20women%20dress&image_size=square",
        description: "时尚优雅的连衣裙，修身设计，优质面料，适合各种场合。",
        specifications: {
            color: ["黑色", "白色", "粉色", "蓝色"],
            size: ["XS", "S", "M", "L"]
        },
        status: "上架"
    },
    {
        id: 21,
        title: "LV Neverfull MM手袋",
        price: 12800,
        costPrice: 8000,
        sales: 567,
        stock: 50,
        category: "clothing",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Louis%20Vuitton%20Neverfull%20handbag&image_size=square",
        description: "经典Monogram帆布，大容量设计，可拆卸收纳袋，优雅实用。",
        specifications: {
            color: ["经典Monogram", "Damier Ebene", "Damier Azur"],
            size: ["PM", "MM", "GM"]
        },
        status: "上架"
    },
    {
        id: 22,
        title: "香奈儿N°5香水",
        price: 1280,
        costPrice: 700,
        sales: 2345,
        stock: 300,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chanel%20No.5%20perfume&image_size=square",
        description: "经典花香调，优雅持久，标志性玻璃瓶设计，奢华体验。",
        specifications: {
            volume: ["50ml", "100ml", "150ml"],
            type: ["EDT淡香水", "EDP浓香水"]
        },
        status: "上架"
    },
    {
        id: 23,
        title: "资生堂红腰子精华",
        price: 860,
        costPrice: 500,
        sales: 3456,
        stock: 400,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Shiseido%20Ultimune%20serum&image_size=square",
        description: "抵御肌肤老化，增强肌肤抵抗力，改善肌肤纹理，提亮肤色。",
        specifications: {
            volume: ["30ml", "50ml", "75ml"]
        },
        status: "上架"
    },
    {
        id: 24,
        title: "娇兰复原蜜精华",
        price: 1280,
        costPrice: 750,
        sales: 1890,
        stock: 250,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guerlain%20Abeille%20Royale%20serum&image_size=square",
        description: "蜂蜜精华，保湿修护，改善肌肤弹性，令肌肤光滑细腻。",
        specifications: {
            volume: ["30ml", "50ml"]
        },
        status: "上架"
    },
    {
        id: 25,
        title: "星巴克咖啡胶囊套装",
        price: 198,
        costPrice: 120,
        sales: 4567,
        stock: 1500,
        category: "food",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Starbucks%20coffee%20capsules&image_size=square",
        description: "多种口味咖啡胶囊，方便快捷，在家享受星巴克品质咖啡。",
        specifications: {
            flavor: ["美式", "拿铁", "卡布奇诺", "浓缩", "焦糖玛奇朵"],
            quantity: ["10粒", "20粒", "30粒"]
        },
        status: "上架"
    },
    {
        id: 26,
        title: "进口牛排套餐",
        price: 398,
        costPrice: 250,
        sales: 2345,
        stock: 800,
        category: "food",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20beef%20steak%20set&image_size=square",
        description: "澳洲进口牛排，雪花纹理，鲜嫩多汁，家庭聚餐首选。",
        specifications: {
            type: ["西冷", "菲力", "眼肉", "战斧"],
            weight: ["200g", "300g", "500g"]
        },
        status: "上架"
    },
    {
        id: 27,
        title: "双立人刀具套装",
        price: 1999,
        costPrice: 1200,
        sales: 1234,
        stock: 200,
        category: "home",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zwilling%20kitchen%20knife%20set&image_size=square",
        description: "德国进口钢材，锋利耐用，人体工学设计，厨房必备工具。",
        specifications: {
            pieces: ["5件套", "7件套", "10件套"],
            material: ["不锈钢", " Damascus钢"]
        },
        status: "上架"
    },
    {
        id: 28,
        title: "戴森V15吸尘器",
        price: 4990,
        costPrice: 3500,
        sales: 890,
        stock: 80,
        category: "home",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20V15%20cordless%20vacuum&image_size=square",
        description: "激光探测微尘，智能调节吸力，60分钟续航，深层清洁。",
        specifications: {
            type: ["无绳吸尘器"],
            accessories: ["多种吸头"]
        },
        status: "上架"
    },
    {
        id: 29,
        title: "任天堂健身环大冒险",
        price: 499,
        costPrice: 300,
        sales: 5678,
        stock: 1000,
        category: "sports",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nintendo%20Ring%20Fit%20Adventure&image_size=square",
        description: "体感健身游戏，轻松有趣，在家就能锻炼身体，老少皆宜。",
        specifications: {
            components: ["健身环", "腿部固定带", "游戏卡带"]
        },
        status: "上架"
    },
    {
        id: 30,
        title: "瑜伽垫套装",
        price: 199,
        costPrice: 100,
        sales: 3456,
        stock: 2000,
        category: "sports",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yoga%20mat%20set&image_size=square",
        description: "天然橡胶材质，防滑耐用，加厚设计，舒适体验。",
        specifications: {
            thickness: ["6mm", "8mm", "10mm"],
            color: ["黑色", "蓝色", "紫色", "绿色"]
        },
        status: "上架"
    },
    {
        id: 31,
        title: "哈利波特全集",
        price: 398,
        costPrice: 200,
        sales: 5678,
        stock: 1500,
        category: "books",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Harry%20Potter%20book%20collection&image_size=square",
        description: "全套7册精装版，经典魔幻小说，收藏价值高，适合各个年龄段。",
        specifications: {
            format: ["精装", "平装"],
            language: ["中文", "英文"]
        },
        status: "上架"
    },
    {
        id: 32,
        title: "乐高创意百变系列",
        price: 299,
        costPrice: 180,
        sales: 4567,
        stock: 2000,
        category: "toys",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=LEGO%20Creator%20set&image_size=square",
        description: "三种拼搭模式，激发创造力，培养动手能力，适合儿童和成人。",
        specifications: {
            pieces: ["300+", "500+", "1000+"],
            age: ["7+", "9+", "12+"]
        },
        status: "上架"
    },
    {
        id: 33,
        title: "大疆Mavic 3无人机",
        price: 12999,
        costPrice: 9000,
        sales: 678,
        stock: 60,
        category: "electronics",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=DJI%20Mavic%203%20drone&image_size=square",
        description: "哈苏相机，4K高清视频，智能避障，46分钟续航，专业航拍体验。",
        specifications: {
            model: ["标准版", "畅飞套装"],
            camera: ["哈苏L2D-20c"]
        },
        status: "上架"
    },
    {
        id: 34,
        title: "戴森吹风机",
        price: 2790,
        costPrice: 1800,
        sales: 3456,
        stock: 300,
        category: "beauty",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20Supersonic%20hair%20dryer&image_size=square",
        description: "智能温控，快速干发，减少损伤，多种风嘴，适合各种发质。",
        specifications: {
            color: ["镍蓝色", "紫红色", "铜金色"],
            attachments: ["顺滑风嘴", "造型风嘴", "扩散风嘴"]
        },
        status: "上架"
    },
    {
        id: 35,
        title: "任天堂马里奥赛车8",
        price: 299,
        costPrice: 180,
        sales: 8900,
        stock: 5000,
        category: "toys",
        image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Mario%20Kart%208%20Deluxe%20game&image_size=square",
        description: "经典赛车游戏，多人联机，丰富赛道，趣味道具，全家娱乐首选。",
        specifications: {
            platform: ["Nintendo Switch"],
            players: ["1-4人"]
        },
        status: "上架"
    }
];

async function initData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB连接成功');

        await Product.deleteMany({});
        console.log('已清空现有商品数据');

        await Product.insertMany(products);
        console.log(`成功导入 ${products.length} 个商品`);

        mongoose.disconnect();
        console.log('数据初始化完成');
    } catch (error) {
        console.error('数据初始化失败:', error);
        mongoose.disconnect();
        process.exit(1);
    }
}

initData();