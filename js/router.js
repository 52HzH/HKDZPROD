// 路由系统模块

class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.params = {};
        this.query = {};
        
        // 初始化
        this.init();
    }
    
    /**
     * 初始化路由系统
     */
    init() {
        // 监听浏览器前进后退
        window.addEventListener('popstate', (event) => {
            this.handleRoute(window.location.hash);
        });
        
        // 监听页面加载
        window.addEventListener('load', () => {
            this.handleRoute(window.location.hash);
        });
        
        // 默认路由
        this.addRoute('/', () => this.renderHomePage());
        this.addRoute('/category/:id', (params) => this.renderCategoryPage(params.id));
        this.addRoute('/product/:id', (params) => this.renderProductPage(params.id));
        this.addRoute('/search', (params) => this.renderSearchPage(params.q));
        
        // 初始化导航
        this.initNavigation();
    }
    
    /**
     * 添加路由
     * @param {string} path 路径
     * @param {Function} handler 处理函数
     */
    addRoute(path, handler) {
        this.routes.set(path, handler);
    }
    
    /**
     * 导航到指定路径
     * @param {string} path 路径
     */
    navigate(path) {
        if (!path.startsWith('#')) {
            path = '#' + path;
        }
        
        window.location.hash = path;
        this.handleRoute(path);
    }
    
    /**
     * 处理路由
     * @param {string} hash URL hash
     */
    handleRoute(hash) {
        // 解析路径
        const path = this.parsePath(hash);
        
        // 查找匹配的路由
        const matchedRoute = this.matchRoute(path);
        
        if (matchedRoute) {
            this.currentRoute = path.pathname;
            this.params = matchedRoute.params;
            this.query = matchedRoute.query;
            
            // 执行路由处理函数
            try {
                matchedRoute.handler(matchedRoute.params);
                this.updateNavigation(path.pathname);
            } catch (error) {
                console.error('Route handler error:', error);
                this.renderErrorPage(error);
            }
        } else {
            // 404页面
            this.render404Page();
        }
    }
    
    /**
     * 解析路径
     * @param {string} hash URL hash
     * @returns {Object} 路径信息
     */
    parsePath(hash) {
        const path = hash.replace(/^#/, '');
        const [pathname, search] = path.split('?');
        
        // 解析查询参数
        const query = {};
        if (search) {
            const searchParams = new URLSearchParams(search);
            searchParams.forEach((value, key) => {
                query[key] = value;
            });
        }
        
        return { pathname, query };
    }
    
    /**
     * 匹配路由
     * @param {Object} path 路径信息
     * @returns {Object|null} 匹配的路由
     */
    matchRoute(path) {
        const { pathname } = path;
        
        // 遍历所有路由
        for (const [routePath, handler] of this.routes) {
            const result = this.matchPath(routePath, pathname);
            if (result.match) {
                return {
                    handler,
                    params: result.params,
                    query: path.query
                };
            }
        }
        
        return null;
    }
    
    /**
     * 匹配路径模式
     * @param {string} pattern 路径模式
     * @param {string} pathname 实际路径
     * @returns {Object} 匹配结果
     */
    matchPath(pattern, pathname) {
        const patternParts = pattern.split('/').filter(part => part);
        const pathnameParts = pathname.split('/').filter(part => part);
        
        const params = {};
        
        // 长度不匹配
        if (patternParts.length !== pathnameParts.length) {
            return { match: false, params };
        }
        
        // 逐段匹配
        for (let i = 0; i < patternParts.length; i++) {
            const patternPart = patternParts[i];
            const pathnamePart = pathnameParts[i];
            
            if (patternPart.startsWith(':')) {
                // 动态参数
                const paramName = patternPart.substring(1);
                params[paramName] = decodeURIComponent(pathnamePart);
            } else if (patternPart !== pathnamePart) {
                // 静态参数不匹配
                return { match: false, params };
            }
        }
        
        return { match: true, params };
    }
    
    /**
     * 更新导航状态
     * @param {string} path 当前路径
     */
    updateNavigation(path) {
        const navLinks = Utils.$$('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // 根据路径激活对应的导航项
        if (path === '/') {
            const homeLink = Utils.$$('.nav-link[data-category="home"]')[0];
            if (homeLink) homeLink.classList.add('active');
        } else if (path.startsWith('/category/')) {
            const categoryId = path.split('/')[2];
            const categoryLink = Utils.$$(`.nav-link[data-category="${categoryId}"]`)[0];
            if (categoryLink) categoryLink.classList.add('active');
        }
    }
    
    /**
     * 初始化导航
     */
    initNavigation() {
        const navLinks = Utils.$$('.nav-link');
        navLinks.forEach(link => {
            Utils.addEvent(link, 'click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                this.navigate(href.substring(1)); // 移除#
            });
        });
    }
    
    /**
     * 获取当前路径
     * @returns {string} 当前路径
     */
    getCurrentPath() {
        return this.currentRoute;
    }
    
    /**
     * 获取路由参数
     * @param {string} name 参数名
     * @returns {string} 参数值
     */
    getParam(name) {
        return this.params[name];
    }
    
    /**
     * 获取查询参数
     * @param {string} name 参数名
     * @returns {string} 参数值
     */
    getQuery(name) {
        return this.query[name];
    }
    
    // ========== 页面渲染方法 ==========
    
    /**
     * 渲染首页
     */
    renderHomePage() {
        this.showLoading();
        
        // 模拟异步加载
        setTimeout(() => {
            const categories = DataManager.getCategories();
            const contentArea = Utils.$('#contentArea');
            
            // 清空内容
            contentArea.innerHTML = '';
            
            // 页面标题
            const pageHeader = Components.render('PageHeader', {
                title: i18n.t('categories.title'),
                subtitle: i18n.t('categories.description')
            }, document.createElement('div'));
            
            contentArea.appendChild(pageHeader);
            
            // 类目网格
            if (categories.length > 0) {
                const grid = Components.createGrid(categories, 'CategoryCardLarge', 'categories-grid');
                contentArea.appendChild(grid);
            } else {
                const emptyState = Components.render('EmptyState', {
                    icon: '📦',
                    title: '暂无分类',
                    description: '系统暂无产品分类数据'
                });
                contentArea.appendChild(emptyState);
            }
            
            this.hideLoading();
        }, 500);
    }
    
    /**
     * 渲染类目页面
     * @param {string} categoryId 类目ID
     */
    renderCategoryPage(categoryId) {
        this.showLoading();
        
        setTimeout(() => {
            const category = DataManager.getCategory(categoryId);
            const contentArea = Utils.$('#contentArea');
            
            contentArea.innerHTML = '';
            
            if (!category) {
                this.render404Page();
                return;
            }
            
            // 设置当前类目
            DataManager.setCurrentCategory(categoryId);
            
            // 面包屑导航
            const breadcrumbData = DataManager.getBreadcrumb(categoryId);
            if (breadcrumbData.length > 1) {
                const breadcrumb = Components.render('Breadcrumb', breadcrumbData);
                contentArea.appendChild(breadcrumb);
            }
            
            // 页面标题
            const pageHeader = Components.render('PageHeader', {
                title: category.name[i18n.getCurrentLanguage()],
                subtitle: category.description[i18n.getCurrentLanguage()]
            });
            contentArea.appendChild(pageHeader);
            
            // 子类目或产品
            const children = DataManager.getCategoryChildren(categoryId);
            if (children.length > 0) {
                // 有子类目，显示子类目
                const grid = Components.createGrid(children, 'CategoryCardDetail', 'details-grid');
                contentArea.appendChild(grid);
            } else {
                // 没有子类目，显示产品（这里暂时显示搜索界面）
                const searchHint = Components.render('EmptyState', {
                    icon: '🔗',
                    title: '即将开放',
                    description: '三级页面将嵌入金山在线文档'
                });
                contentArea.appendChild(searchHint);
            }
            
            this.hideLoading();
        }, 500);
    }
    
    /**
     * 渲染产品页面
     * @param {string} productId 产品ID
     */
    renderProductPage(productId) {
        this.showLoading();
        
        setTimeout(() => {
            const product = DataManager.getProduct(productId);
            const contentArea = Utils.$('#contentArea');
            
            contentArea.innerHTML = '';
            
            if (!product) {
                this.render404Page();
                return;
            }
            
            // 面包屑导航
            const breadcrumbData = DataManager.getBreadcrumb(product.categoryId);
            breadcrumbData.push({
                id: product.id,
                name: product.name
            });
            const breadcrumb = Components.render('Breadcrumb', breadcrumbData);
            contentArea.appendChild(breadcrumb);
            
            // 产品详情（这里简化为卡片显示）
            const productCard = Components.render('ProductCard', product);
            contentArea.appendChild(productCard);
            
            this.hideLoading();
        }, 500);
    }
    
    /**
     * 渲染搜索页面
     * @param {string} keyword 搜索关键词
     */
    renderSearchPage(keyword) {
        this.showLoading();
        
        setTimeout(() => {
            const results = DataManager.searchProducts(keyword);
            const contentArea = Utils.$('#contentArea');
            
            contentArea.innerHTML = '';
            
            // 搜索结果容器
            const searchResults = Components.createSearchResults(results);
            contentArea.appendChild(searchResults);
            
            this.hideLoading();
        }, 300);
    }
    
    /**
     * 渲染404页面
     */
    render404Page() {
        const contentArea = Utils.$('#contentArea');
        contentArea.innerHTML = '';
        
        const errorState = Components.render('ErrorState', {
            title: '页面未找到',
            description: '抱歉，您访问的页面不存在。',
            onRetry: () => this.navigate('/')
        });
        
        contentArea.appendChild(errorState);
        this.hideLoading();
    }
    
    /**
     * 渲染错误页面
     * @param {Error} error 错误对象
     */
    renderErrorPage(error) {
        const contentArea = Utils.$('#contentArea');
        contentArea.innerHTML = '';
        
        const errorState = Components.render('ErrorState', {
            title: '页面加载失败',
            description: error.message || '发生了未知错误，请稍后重试。',
            onRetry: () => window.location.reload()
        });
        
        contentArea.appendChild(errorState);
        this.hideLoading();
    }
    
    /**
     * 显示加载状态
     */
    showLoading() {
        const loadingState = Utils.$('#loadingState');
        if (loadingState) {
            Utils.show(loadingState);
        }
        
        const contentArea = Utils.$('#contentArea');
        if (contentArea) {
            contentArea.style.opacity = '0.5';
        }
    }
    
    /**
     * 隐藏加载状态
     */
    hideLoading() {
        const loadingState = Utils.$('#loadingState');
        if (loadingState) {
            Utils.hide(loadingState);
        }
        
        const contentArea = Utils.$('#contentArea');
        if (contentArea) {
            contentArea.style.opacity = '1';
        }
    }
}

// 创建全局路由实例
window.Router = new Router();