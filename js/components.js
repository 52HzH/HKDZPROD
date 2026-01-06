// 组件系统模块

class ComponentManager {
    constructor() {
        this.components = new Map();
        this.init();
    }
    
    /**
     * 初始化组件系统
     */
    init() {
        // 注册基础组件
        this.registerComponents();
    }
    
    /**
     * 注册组件
     * @param {string} name 组件名
     * @param {Function} componentFunc 组件函数
     */
    registerComponent(name, componentFunc) {
        this.components.set(name, componentFunc);
    }
    
    /**
     * 渲染组件
     * @param {string} name 组件名
     * @param {Object} props 属性
     * @param {HTMLElement} container 容器元素
     */
    renderComponent(name, props = {}, container) {
        const componentFunc = this.components.get(name);
        if (!componentFunc) {
            console.error(`Component "${name}" not found`);
            return null;
        }
        
        const element = componentFunc(props);
        if (container) {
            container.innerHTML = '';
            container.appendChild(element);
        }
        return element;
    }
    
    /**
     * 注册所有组件
     */
    registerComponents() {
        // 注册一级类目卡片组件
        this.registerComponent('CategoryCardLarge', this.createCategoryCardLarge);
        
        // 注册二级类目卡片组件
        this.registerComponent('CategoryCardDetail', this.createCategoryCardDetail);
        
        // 注册产品卡片组件
        this.registerComponent('ProductCard', this.createProductCard);
        
        // 注册面包屑组件
        this.registerComponent('Breadcrumb', this.createBreadcrumb);
        
        // 注册页面标题组件
        this.registerComponent('PageHeader', this.createPageHeader);
        
        // 注册加载状态组件
        this.registerComponent('LoadingState', this.createLoadingState);
        
        // 注册空状态组件
        this.registerComponent('EmptyState', this.createEmptyState);
        
        // 注册错误状态组件
        this.registerComponent('ErrorState', this.createErrorState);
    }
    
    /**
     * 创建一级类目卡片（大卡片）
     * @param {Object} category 类目数据
     * @returns {HTMLElement} 卡片元素
     */
    createCategoryCardLarge(category) {
        const card = Utils.createElement('div', {
            className: 'category-card-large',
            onclick: () => {
                Router.navigate(`/category/${category.id}`);
            }
        });
        
        const content = Utils.createElement('div', {
            className: 'category-card-content'
        });
        
        // 标题
        const title = Utils.createElement('h3', {
            className: 'category-card-title',
            textContent: category.name[i18n.getCurrentLanguage()]
        });
        
        // 描述
        const description = Utils.createElement('p', {
            className: 'category-card-description',
            textContent: category.description[i18n.getCurrentLanguage()]
        });
        
        content.appendChild(title);
        content.appendChild(description);
        
        // 如果有图片，添加到顶部
        if (category.image) {
            const image = Utils.createElement('img', {
                src: category.image,
                alt: category.name[i18n.getCurrentLanguage()],
                className: 'category-card-image'
            });
            card.appendChild(image);
        }
        
        card.appendChild(content);
        
        return card;
    }
    
    /**
     * 创建二级类目卡片（详细卡片）
     * @param {Object} category 类目数据
     * @returns {HTMLElement} 卡片元素
     */
    createCategoryCardDetail(category) {
        const card = Utils.createElement('div', {
            className: 'category-card-detail',
            onclick: () => {
                Router.navigate(`/category/${category.id}`);
            }
        });
        
        const content = Utils.createElement('div', {
            className: 'category-card-detail-content'
        });
        
        // 图片
        if (category.image) {
            const image = Utils.createElement('img', {
                src: category.image,
                alt: category.name[i18n.getCurrentLanguage()],
                className: 'category-card-detail-image'
            });
            content.appendChild(image);
        }
        
        // 信息区域
        const info = Utils.createElement('div', {
            className: 'category-card-detail-info'
        });
        
        // 标题
        const title = Utils.createElement('h3', {
            className: 'category-card-detail-title',
            textContent: category.name[i18n.getCurrentLanguage()]
        });
        
        // 描述
        const description = Utils.createElement('p', {
            className: 'category-card-detail-description',
            textContent: category.description[i18n.getCurrentLanguage()]
        });
        
        info.appendChild(title);
        info.appendChild(description);
        content.appendChild(info);
        
        card.appendChild(content);
        return card;
    }
    
    /**
     * 创建产品卡片
     * @param {Object} product 产品数据
     * @returns {HTMLElement} 卡片元素
     */
    createProductCard(product) {
        const card = Utils.createElement('div', {
            className: 'product-card',
            onclick: () => {
                Router.navigate(`/product/${product.id}`);
            }
        });
        
        // 图片
        const image = Utils.createElement('img', {
            src: product.image,
            alt: product.name[i18n.getCurrentLanguage()],
            className: 'product-card-image'
        });
        
        const content = Utils.createElement('div', {
            className: 'product-card-content'
        });
        
        // 标题
        const title = Utils.createElement('h4', {
            className: 'product-card-title',
            textContent: product.name[i18n.getCurrentLanguage()]
        });
        
        // 描述
        const description = Utils.createElement('p', {
            className: 'product-card-description',
            textContent: Utils.truncateText(product.description[i18n.getCurrentLanguage()], 80)
        });
        
        content.appendChild(title);
        content.appendChild(description);
        
        card.appendChild(image);
        card.appendChild(content);
        
        return card;
    }
    
    /**
     * 创建面包屑导航
     * @param {Array} breadcrumbData 面包屑数据
     * @returns {HTMLElement} 面包屑元素
     */
    createBreadcrumb(breadcrumbData) {
        const breadcrumb = Utils.createElement('nav', {
            className: 'breadcrumb',
            'aria-label': '面包屑导航'
        });
        
        breadcrumbData.forEach((item, index) => {
            if (index === breadcrumbData.length - 1) {
                // 最后一个项目（当前页面）
                const current = Utils.createElement('span', {
                    className: 'breadcrumb-current',
                    textContent: item.name[i18n.getCurrentLanguage()]
                });
                breadcrumb.appendChild(current);
            } else {
                // 可点击的链接
                const link = Utils.createElement('a', {
                    href: `#/category/${item.id}`,
                    className: 'breadcrumb-link',
                    textContent: item.name[i18n.getCurrentLanguage()]
                });
                
                // 添加点击事件
                Utils.addEvent(link, 'click', (e) => {
                    e.preventDefault();
                    Router.navigate(`/category/${item.id}`);
                });
                
                breadcrumb.appendChild(link);
                
                // 添加分隔符
                const separator = Utils.createElement('span', {
                    className: 'breadcrumb-separator',
                    textContent: ' > '
                });
                breadcrumb.appendChild(separator);
            }
        });
        
        return breadcrumb;
    }
    
    /**
     * 创建页面标题
     * @param {Object} titleData 标题数据
     * @returns {HTMLElement} 页面标题元素
     */
    createPageHeader(titleData) {
        const header = Utils.createElement('div', {
            className: 'page-header'
        });
        
        // 标题
        const title = Utils.createElement('h1', {
            className: 'page-title',
            textContent: titleData.title
        });
        
        header.appendChild(title);
        
        // 副标题（如果有）
        if (titleData.subtitle) {
            const subtitle = Utils.createElement('p', {
                className: 'page-subtitle',
                textContent: titleData.subtitle
            });
            header.appendChild(subtitle);
        }
        
        return header;
    }
    
    /**
     * 创建加载状态
     * @param {string} message 加载消息
     * @returns {HTMLElement} 加载状态元素
     */
    createLoadingState(message = '加载中...') {
        const state = Utils.createElement('div', {
            className: 'loading-state'
        });
        
        const loading = Utils.createElement('div', {
            className: 'loading'
        });
        
        const text = Utils.createElement('span', {
            className: 'loading-text',
            textContent: i18n.t('common.loading')
        });
        
        state.appendChild(loading);
        state.appendChild(text);
        
        return state;
    }
    
    /**
     * 创建空状态
     * @param {Object} data 空状态数据
     * @returns {HTMLElement} 空状态元素
     */
    createEmptyState(data) {
        const state = Utils.createElement('div', {
            className: 'empty-state'
        });
        
        // 图标
        const icon = Utils.createElement('div', {
            className: 'empty-state-icon',
            textContent: data.icon || '📦'
        });
        
        // 标题
        const title = Utils.createElement('h3', {
            className: 'empty-state-title',
            textContent: data.title || i18n.t('common.noData')
        });
        
        // 描述
        const description = Utils.createElement('p', {
            className: 'empty-state-description',
            textContent: data.description || ''
        });
        
        state.appendChild(icon);
        state.appendChild(title);
        state.appendChild(description);
        
        return state;
    }
    
    /**
     * 创建错误状态
     * @param {Object} data 错误状态数据
     * @returns {HTMLElement} 错误状态元素
     */
    createErrorState(data) {
        const state = Utils.createElement('div', {
            className: 'error-state'
        });
        
        // 图标
        const icon = Utils.createElement('div', {
            className: 'error-icon',
            textContent: '⚠️'
        });
        
        // 标题
        const title = Utils.createElement('h3', {
            className: 'error-title',
            textContent: data.title || i18n.t('common.error')
        });
        
        // 描述
        const description = Utils.createElement('p', {
            className: 'error-description',
            textContent: data.description || ''
        });
        
        // 重试按钮
        const retryButton = Utils.createElement('button', {
            className: 'error-retry',
            textContent: i18n.t('common.retry'),
            onclick: data.onRetry || (() => window.location.reload())
        });
        
        state.appendChild(icon);
        state.appendChild(title);
        state.appendChild(description);
        state.appendChild(retryButton);
        
        return state;
    }
    
    /**
     * 创建网格容器
     * @param {Array} items 项目数组
     * @param {string} componentName 组件名
     * @param {string} gridClass 网格类名
     * @returns {HTMLElement} 网格容器
     */
    createGrid(items, componentName, gridClass = 'products-grid') {
        const grid = Utils.createElement('div', {
            className: gridClass
        });
        
        items.forEach(item => {
            const component = this.components.get(componentName);
            if (component) {
                const element = component.call(this, item);
                grid.appendChild(element);
            }
        });
        
        return grid;
    }
    
    /**
     * 创建分割线
     * @param {boolean} thick 是否加粗
     * @returns {HTMLElement} 分割线元素
     */
    createDivider(thick = false) {
        return Utils.createElement('div', {
            className: thick ? 'divider-thick' : 'divider'
        });
    }
    
    /**
     * 创建搜索结果容器
     * @param {Array} results 搜索结果
     * @returns {HTMLElement} 搜索结果容器
     */
    createSearchResults(results) {
        const container = Utils.createElement('div', {
            className: 'search-results'
        });
        
        // 搜索结果标题
        const title = Utils.createElement('h2', {
            className: 'search-results-title',
            textContent: i18n.t('search.results')
        });
        
        container.appendChild(title);
        
        if (results.length === 0) {
            // 无搜索结果
            const noResults = this.createEmptyState({
                icon: '🔍',
                title: i18n.t('search.noResults'),
                description: i18n.t('search.noResultsHint')
            });
            container.appendChild(noResults);
        } else {
            // 显示搜索结果
            const grid = this.createGrid(results, 'ProductCard');
            container.appendChild(grid);
        }
        
        return container;
    }
}

// 创建全局组件管理器实例
window.ComponentManager = new ComponentManager();

// 导出组件管理器
window.Components = {
    render: (name, props, container) => ComponentManager.renderComponent(name, props, container),
    createGrid: (items, componentName, gridClass) => ComponentManager.createGrid(items, componentName, gridClass),
    createDivider: (thick) => ComponentManager.createDivider(thick),
    createSearchResults: (results) => ComponentManager.createSearchResults(results)
};

// 确保组件管理器方法存在
window.ComponentManager.renderComponent = function(name, props, container) {
    return ComponentManager.renderComponent(name, props, container);
};
window.ComponentManager.createGrid = function(items, componentName, gridClass) {
    return ComponentManager.createGrid(items, componentName, gridClass);
};
window.ComponentManager.createDivider = function(thick) {
    return ComponentManager.createDivider(thick);
};
window.ComponentManager.createSearchResults = function(results) {
    return ComponentManager.createSearchResults(results);
};