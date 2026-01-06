// 国际化模块

class I18n {
    constructor() {
        this.currentLanguage = 'zh';
        this.translations = {};
        this.fallbackLanguage = 'zh';
        
        // 初始化语言
        this.init();
    }
    
    /**
     * 初始化国际化
     */
    init() {
        // 从localStorage获取保存的语言
        const savedLanguage = Utils.Storage.get('language', 'zh');
        this.setLanguage(savedLanguage);
        
        // 绑定语言切换事件
        this.bindLanguageSwitcher();
    }
    
    /**
     * 设置语言
     * @param {string} language 语言代码
     */
    setLanguage(language) {
        if (this.translations[language]) {
            this.currentLanguage = language;
            Utils.Storage.set('language', language);
            this.updateLanguageButtons();
            this.updatePageContent();
        }
    }
    
    /**
     * 获取当前语言
     * @returns {string} 当前语言
     */
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    /**
     * 翻译文本
     * @param {string} key 翻译键
     * @param {Object} params 参数
     * @returns {string} 翻译后的文本
     */
    t(key, params = {}) {
        const keys = key.split('.');
        let value = this.translations[this.currentLanguage];
        
        // 逐级获取嵌套值
        for (const k of keys) {
            value = value?.[k];
        }
        
        // 如果当前语言没有，使用备用语言
        if (!value && this.currentLanguage !== this.fallbackLanguage) {
            value = this.translations[this.fallbackLanguage];
            for (const k of keys) {
                value = value?.[k];
            }
        }
        
        // 如果还是没有，返回键名
        if (!value) {
            return key;
        }
        
        // 替换参数
        if (typeof value === 'string' && Object.keys(params).length > 0) {
            Object.entries(params).forEach(([param, val]) => {
                value = value.replace(new RegExp(`{${param}}`, 'g'), val);
            });
        }
        
        return value;
    }
    
    /**
     * 绑定语言切换器
     */
    bindLanguageSwitcher() {
        const languageButtons = $$('.language-btn');
        languageButtons.forEach(btn => {
            Utils.addEvent(btn, 'click', () => {
                const language = btn.dataset.lang;
                this.setLanguage(language);
            });
        });
    }
    
    /**
     * 更新语言按钮状态
     */
    updateLanguageButtons() {
        const languageButtons = $$('.language-btn');
        languageButtons.forEach(btn => {
            if (btn.dataset.lang === this.currentLanguage) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    /**
     * 更新页面内容
     */
    updatePageContent() {
        // 更新所有带有data-i18n属性的元素
        const elements = $$('[data-i18n]');
        elements.forEach(element => {
            const key = element.dataset.i18n;
            const translation = this.t(key);
            
            // 根据元素类型更新内容
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.type === 'search' || element.type === 'text') {
                    element.placeholder = translation;
                } else {
                    element.value = translation;
                }
            } else {
                element.textContent = translation;
            }
        });
        
        // 更新文档标题
        document.title = this.t('app.title');
        
        // 更新html lang属性
        document.documentElement.lang = this.currentLanguage;
    }
    
    /**
     * 加载翻译文件
     * @param {string} language 语言代码
     * @param {Object} translations 翻译对象
     */
    loadTranslations(language, translations) {
        this.translations[language] = translations;
    }
}

// 创建全局国际化实例
window.i18n = new I18n();

// 默认翻译数据
const defaultTranslations = {
    zh: {
        app: {
            title: '五金产品数据库'
        },
        nav: {
            home: '首页',
            tools: '工具类',
            fasteners: '紧固件类',
            connectors: '连接件类',
            hardware: '五金配件'
        },
        search: {
            placeholder: '搜索产品...',
            results: '搜索结果',
            noResults: '没有找到相关产品',
            noResultsHint: '请尝试使用其他关键词搜索'
        },
        common: {
            loading: '加载中...',
            error: '出错了',
            retry: '重试',
            back: '返回',
            more: '更多',
            details: '详情',
            description: '描述'
        },
        categories: {
            title: '产品分类',
            description: '浏览我们的五金产品分类'
        },
        products: {
            title: '产品列表',
            noProducts: '暂无产品'
        }
    },
    en: {
        app: {
            title: 'Hardware Products Database'
        },
        nav: {
            home: 'Home',
            tools: 'Tools',
            fasteners: 'Fasteners',
            connectors: 'Connectors',
            hardware: 'Hardware'
        },
        search: {
            placeholder: 'Search products...',
            results: 'Search Results',
            noResults: 'No products found',
            noResultsHint: 'Try searching with different keywords'
        },
        common: {
            loading: 'Loading...',
            error: 'Error',
            retry: 'Retry',
            back: 'Back',
            more: 'More',
            details: 'Details',
            description: 'Description'
        },
        categories: {
            title: 'Product Categories',
            description: 'Browse our hardware product categories'
        },
        products: {
            title: 'Product List',
            noProducts: 'No products available'
        }
    }
};

// 加载默认翻译
Object.entries(defaultTranslations).forEach(([language, translations]) => {
    i18n.loadTranslations(language, translations);
});