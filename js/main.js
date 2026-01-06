// 简化版主程序入口

class App {
    constructor() {
        this.init();
    }
    
    /**
     * 初始化应用
     */
    init() {
        console.log('🚀 五金产品数据库系统启动中...');
        
        // 绑定事件监听器
        this.bindEventListeners();
        
        console.log('✅ 系统初始化完成');
    }
    
    /**
     * 绑定事件监听器
     */
    bindEventListeners() {
        // 搜索输入框事件
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.performSearch(e.target.value);
            });
            
            // 回车搜索
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch(e.target.value);
                }
            });
        }
        
        // 侧边栏导航点击事件
        this.initSidebarNavigation();
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }
    
    /**
     * 初始化侧边栏导航
     */
    initSidebarNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.category-section');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // 移除所有活跃状态
                navLinks.forEach(l => l.classList.remove('active'));
                
                // 添加当前活跃状态
                link.classList.add('active');
                
                // 获取目标锚点
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // 平滑滚动到目标位置
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                        inline: 'nearest'
                    });
                }
            });
        });
        
        // 添加滚动监听，更新活跃导航项
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    /**
     * 执行搜索
     * @param {string} keyword 搜索关键词
     */
    performSearch(keyword) {
        if (!keyword.trim()) {
            return;
        }
        
        console.log('搜索关键词:', keyword);
        // 这里可以添加搜索逻辑
    }
    
    /**
     * 处理键盘快捷键
     * @param {KeyboardEvent} e 键盘事件
     */
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + K 聚焦搜索框
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.focus();
            }
        }
    }
}

// DOM加载完成后启动应用
document.addEventListener('DOMContentLoaded', () => {
    new App();
});

// 导出应用类
window.Application = {
    restart: () => {
        window.location.reload();
    }
};