// 数据管理模块

class DataManager {
    constructor() {
        this.categories = {};
        this.products = {};
        this.currentCategory = null;
        this.currentProducts = [];
        
        // 初始化模拟数据
        this.initMockData();
    }
    
    /**
     * 初始化模拟数据
     */
    initMockData() {
        // 模拟类目数据
        this.categories = {
            tools: {
                id: 'tools',
                name: { zh: '工具类', en: 'Tools' },
                description: { zh: '各种手动和电动工具', en: 'Various manual and power tools' },
                image: 'assets/images/tools-category.jpg',
                parentId: null,
                children: [
                    {
                        id: 'hand-tools',
                        name: { zh: '手动工具', en: 'Hand Tools' },
                        description: { zh: '锤子、螺丝刀、扳手等手动操作工具', en: 'Hammers, screwdrivers, wrenches and other manual tools' },
                        image: 'assets/images/hand-tools.jpg',
                        parentId: 'tools'
                    },
                    {
                        id: 'power-tools',
                        name: { zh: '电动工具', en: 'Power Tools' },
                        description: { zh: '电钻、切割机、打磨机等电动工具设备', en: 'Electric drills, cutting machines, grinding tools and other power equipment' },
                        image: 'assets/images/power-tools.jpg',
                        parentId: 'tools'
                    },
                    {
                        id: 'measuring-tools',
                        name: { zh: '测量工具', en: 'Measuring Tools' },
                        description: { zh: '卷尺、水平仪、卡尺等测量仪器', en: 'Measuring tapes, levels, calipers and other measuring instruments' },
                        image: 'assets/images/measuring-tools.jpg',
                        parentId: 'tools'
                    }
                ]
            },
            fasteners: {
                id: 'fasteners',
                name: { zh: '紧固件类', en: 'Fasteners' },
                description: { zh: '螺丝、螺栓、螺母等紧固连接件', en: 'Screws, bolts, nuts and other fastening parts' },
                image: 'assets/images/fasteners-category.jpg',
                parentId: null,
                children: [
                    {
                        id: 'screws',
                        name: { zh: '螺丝', en: 'Screws' },
                        description: { zh: '各种规格和材质的螺丝产品', en: 'Screws of various specifications and materials' },
                        image: 'assets/images/screws.jpg',
                        parentId: 'fasteners'
                    },
                    {
                        id: 'bolts',
                        name: { zh: '螺栓', en: 'Bolts' },
                        description: { zh: '高强度螺栓连接件', en: 'High-strength bolt fasteners' },
                        image: 'assets/images/bolts.jpg',
                        parentId: 'fasteners'
                    },
                    {
                        id: 'nuts',
                        name: { zh: '螺母', en: 'Nuts' },
                        description: { zh: '配套使用的各种螺母', en: 'Various nuts for matching use' },
                        image: 'assets/images/nuts.jpg',
                        parentId: 'fasteners'
                    }
                ]
            },
            connectors: {
                id: 'connectors',
                name: { zh: '连接件类', en: 'Connectors' },
                description: { zh: '管件、接头等连接配件', en: 'Pipe fittings, joints and other connecting accessories' },
                image: 'assets/images/connectors-category.jpg',
                parentId: null,
                children: [
                    {
                        id: 'pipe-fittings',
                        name: { zh: '管件', en: 'Pipe Fittings' },
                        description: { zh: '各种管材连接和转换配件', en: 'Various pipe connection and conversion accessories' },
                        image: 'assets/images/pipe-fittings.jpg',
                        parentId: 'connectors'
                    },
                    {
                        id: 'joints',
                        name: { zh: '接头', en: 'Joints' },
                        description: { zh: '快速接头和密封连接件', en: 'Quick joints and sealed connectors' },
                        image: 'assets/images/joints.jpg',
                        parentId: 'connectors'
                    }
                ]
            },
            hardware: {
                id: 'hardware',
                name: { zh: '五金配件', en: 'Hardware' },
                description: { zh: '门窗配件、装饰五金等', en: 'Door and window accessories, decorative hardware' },
                image: 'assets/images/hardware-category.jpg',
                parentId: null,
                children: [
                    {
                        id: 'door-hardware',
                        name: { zh: '门窗五金', en: 'Door & Window Hardware' },
                        description: { zh: '门锁、拉手、合页等门窗配件', en: 'Door locks, handles, hinges and other door/window accessories' },
                        image: 'assets/images/door-hardware.jpg',
                        parentId: 'hardware'
                    },
                    {
                        id: 'decorative-hardware',
                        name: { zh: '装饰五金', en: 'Decorative Hardware' },
                        description: { zh: '装饰拉手、挂钩等美化配件', en: 'Decorative handles, hooks and other beautification accessories' },
                        image: 'assets/images/decorative-hardware.jpg',
                        parentId: 'hardware'
                    }
                ]
            }
        };
        
        // 模拟产品数据
        this.products = {
            'hammer-001': {
                id: 'hammer-001',
                name: { zh: '羊角锤', en: 'Claw Hammer' },
                description: { zh: '优质钢材制造，手感舒适，适用于各种敲击和拔钉作业', en: 'Made of high-quality steel, comfortable grip, suitable for various hammering and nail pulling tasks' },
                image: 'assets/images/products/hammer-001.jpg',
                categoryId: 'hand-tools',
                price: '¥25.80',
                specifications: { zh: '重量: 500g', en: 'Weight: 500g' }
            },
            'screwdriver-001': {
                id: 'screwdriver-001',
                name: { zh: '十字螺丝刀', en: 'Phillips Screwdriver' },
                description: { zh: '防滑手柄设计，刀头硬度高，耐磨耐用', en: 'Anti-slip handle design, high hardness blade, wear-resistant and durable' },
                image: 'assets/images/products/screwdriver-001.jpg',
                categoryId: 'hand-tools',
                price: '¥12.50',
                specifications: { zh: '长度: 150mm', en: 'Length: 150mm' }
            },
            'drill-001': {
                id: 'drill-001',
                name: { zh: '电钻', en: 'Electric Drill' },
                description: { zh: '强劲电机，多档调速，适用于多种材料钻孔', en: 'Powerful motor, multi-speed adjustment, suitable for drilling various materials' },
                image: 'assets/images/products/drill-001.jpg',
                categoryId: 'power-tools',
                price: '¥168.00',
                specifications: { zh: '功率: 650W', en: 'Power: 650W' }
            },
            'tape-measure-001': {
                id: 'tape-measure-001',
                name: { zh: '钢卷尺', en: 'Steel Tape Measure' },
                description: { zh: '5米长钢卷尺，精度高，耐用性强', en: '5-meter steel tape measure, high precision and durability' },
                image: 'assets/images/products/tape-measure-001.jpg',
                categoryId: 'measuring-tools',
                price: '¥18.90',
                specifications: { zh: '长度: 5m', en: 'Length: 5m' }
            },
            'screw-001': {
                id: 'screw-001',
                name: { zh: '自攻螺丝', en: 'Self-tapping Screw' },
                description: { zh: '镀锌处理，防锈性能好，适用于木材和金属连接', en: 'Galvanized treatment, good rust resistance, suitable for wood and metal connections' },
                image: 'assets/images/products/screw-001.jpg',
                categoryId: 'screws',
                price: '¥0.15/个',
                specifications: { zh: '规格: 3×20mm', en: 'Size: 3×20mm' }
            },
            'bolt-001': {
                id: 'bolt-001',
                name: { zh: '六角螺栓', en: 'Hex Bolt' },
                description: { zh: '高强度合金钢制造，适用于重型连接', en: 'Made of high-strength alloy steel, suitable for heavy-duty connections' },
                image: 'assets/images/products/bolt-001.jpg',
                categoryId: 'bolts',
                price: '¥2.80/个',
                specifications: { zh: '规格: M10×50', en: 'Size: M10×50' }
            },
            'nut-001': {
                id: 'nut-001',
                name: { zh: '六角螺母', en: 'Hex Nut' },
                description: { zh: '标准六角螺母，配套螺栓使用', en: 'Standard hex nut, used with bolts' },
                image: 'assets/images/products/nut-001.jpg',
                categoryId: 'nuts',
                price: '¥0.80/个',
                specifications: { zh: '规格: M10', en: 'Size: M10' }
            },
            'door-lock-001': {
                id: 'door-lock-001',
                name: { zh: '门锁', en: 'Door Lock' },
                description: { zh: '不锈钢材质，安全性高，使用寿命长', en: 'Stainless steel material, high security, long service life' },
                image: 'assets/images/products/door-lock-001.jpg',
                categoryId: 'door-hardware',
                price: '¥68.00',
                specifications: { zh: '材质: 不锈钢', en: 'Material: Stainless Steel' }
            }
        };
    }
    
    /**
     * 获取所有一级类目
     * @returns {Array} 一级类目列表
     */
    getCategories() {
        return Object.values(this.categories).filter(cat => !cat.parentId);
    }
    
    /**
     * 根据ID获取类目
     * @param {string} categoryId 类目ID
     * @returns {Object|null} 类目对象
     */
    getCategory(categoryId) {
        return this.categories[categoryId] || null;
    }
    
    /**
     * 获取类目的子项
     * @param {string} categoryId 类目ID
     * @returns {Array} 子类目列表
     */
    getCategoryChildren(categoryId) {
        const category = this.getCategory(categoryId);
        return category ? category.children || [] : [];
    }
    
    /**
     * 设置当前类目
     * @param {string} categoryId 类目ID
     */
    setCurrentCategory(categoryId) {
        this.currentCategory = this.getCategory(categoryId);
        this.updateCurrentProducts();
    }
    
    /**
     * 更新当前产品列表
     */
    updateCurrentProducts() {
        if (!this.currentCategory) {
            this.currentProducts = [];
            return;
        }
        
        if (this.currentCategory.children) {
            // 如果有子项，获取所有子项的产品
            const childIds = this.currentCategory.children.map(child => child.id);
            this.currentProducts = Object.values(this.products).filter(product => 
                childIds.includes(product.categoryId)
            );
        } else {
            // 如果没有子项，获取当前类目的产品
            this.currentProducts = Object.values(this.products).filter(product => 
                product.categoryId === this.currentCategory.id
            );
        }
    }
    
    /**
     * 搜索产品
     * @param {string} keyword 搜索关键词
     * @returns {Array} 搜索结果
     */
    searchProducts(keyword) {
        if (!keyword) return Object.values(this.products);
        
        const searchTerm = keyword.toLowerCase();
        return Object.values(this.products).filter(product => {
            const name = product.name[i18n.getCurrentLanguage()].toLowerCase();
            const description = product.description[i18n.getCurrentLanguage()].toLowerCase();
            return name.includes(searchTerm) || description.includes(searchTerm);
        });
    }
    
    /**
     * 根据类目筛选产品
     * @param {string} categoryId 类目ID
     * @returns {Array} 产品列表
     */
    getProductsByCategory(categoryId) {
        return Object.values(this.products).filter(product => 
            product.categoryId === categoryId
        );
    }
    
    /**
     * 获取推荐产品
     * @param {number} limit 限制数量
     * @returns {Array} 推荐产品列表
     */
    getRecommendedProducts(limit = 6) {
        const allProducts = Object.values(this.products);
        // 简单随机选择
        return allProducts.sort(() => Math.random() - 0.5).slice(0, limit);
    }
    
    /**
     * 获取产品详情
     * @param {string} productId 产品ID
     * @returns {Object|null} 产品对象
     */
    getProduct(productId) {
        return this.products[productId] || null;
    }
    
    /**
     * 获取面包屑导航数据
     * @param {string} categoryId 类目ID
     * @returns {Array} 面包屑数据
     */
    getBreadcrumb(categoryId) {
        const breadcrumb = [];
        let currentCategory = this.getCategory(categoryId);
        
        while (currentCategory) {
            breadcrumb.unshift(currentCategory);
            currentCategory = currentCategory.parentId ? 
                this.getCategory(currentCategory.parentId) : null;
        }
        
        return breadcrumb;
    }
}

// 创建全局数据管理器实例
window.DataManager = new DataManager();