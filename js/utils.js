// 简化版工具函数

/**
 * 获取元素
 * @param {string} selector 选择器
 * @returns {HTMLElement|null} 元素
 */
function $(selector) {
    return document.querySelector(selector);
}

/**
 * 获取所有匹配元素
 * @param {string} selector 选择器
 * @returns {NodeList} 元素列表
 */
function $$(selector) {
    return document.querySelectorAll(selector);
}

/**
 * 添加事件监听器
 * @param {HTMLElement|string} element 元素或选择器
 * @param {string} event 事件名
 * @param {Function} callback 回调函数
 */
function addEvent(element, event, callback) {
    const target = typeof element === 'string' ? $(element) : element;
    if (target) {
        target.addEventListener(event, callback);
    }
}

/**
 * 显示元素
 * @param {HTMLElement|string} element 元素或选择器
 */
function show(element) {
    const target = typeof element === 'string' ? $(element) : element;
    if (target) {
        target.classList.remove('hidden');
    }
}

/**
 * 隐藏元素
 * @param {HTMLElement|string} element 元素或选择器
 */
function hide(element) {
    const target = typeof element === 'string' ? $(element) : element;
    if (target) {
        target.classList.add('hidden');
    }
}

/**
 * 防抖函数
 * @param {Function} func 要防抖的函数
 * @param {number} wait 等待时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * 节流函数
 * @param {Function} func 要节流的函数
 * @param {number} limit 时间间隔（毫秒）
 * @returns {Function} 节流后的函数
 */
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * 截取文本
 * @param {string} text 文本
 * @param {number} maxLength 最大长度
 * @param {string} suffix 后缀
 * @returns {string} 截取后的文本
 */
function truncateText(text, maxLength, suffix = '...') {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * 生成随机ID
 * @param {number} length 长度
 * @returns {string} 随机ID
 */
function generateId(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * 本地存储封装
 */
const Storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Failed to save to localStorage:', error);
        }
    },
    
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Failed to read from localStorage:', error);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Failed to remove from localStorage:', error);
        }
    }
};

// 导出工具函数
window.Utils = {
    $,
    $$,
    addEvent,
    show,
    hide,
    debounce,
    throttle,
    truncateText,
    generateId,
    Storage
};