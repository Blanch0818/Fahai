// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    initScrollEffect();
    
    // 导航链接激活状态
    initNavActive();
    
    // 平滑滚动
    initSmoothScroll();
    
    // 搜索功能
    initSearch();
    
    // 返回顶部按钮
    initBackToTop();
    
    // 新闻卡片动画
    initCardAnimations();
});

// 导航栏滚动效果
function initScrollEffect() {
    const header = document.querySelector('.site-header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });
}

// 导航链接激活状态
function initNavActive() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section-block');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// 平滑滚动
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link, .toc-link, .archive-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // 如果是页面内的锚点链接
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 100;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// 搜索功能
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput && searchBtn) {
        // 搜索按钮点击事件
        searchBtn.addEventListener('click', performSearch);
        
        // 回车键搜索
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        function performSearch() {
            const query = searchInput.value.trim();
            
            if (query) {
                // 这里可以实现实际的搜索功能
                alert('搜索功能：\n搜索关键词：' + query + '\n\n（这是演示功能，实际搜索需要后端支持）');
                
                // 清空搜索框
                searchInput.value = '';
            } else {
                searchInput.focus();
            }
        }
    }
}

// 返回顶部按钮
function initBackToTop() {
    // 创建返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #8B0000;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(backToTopBtn);
    
    // 滚动显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // 点击返回顶部
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 悬停效果
    backToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.background = '#A52A2A';
    });
    
    backToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = '#8B0000';
    });
}

// 新闻卡片动画
function initCardAnimations() {
    // 观察器选项
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // 创建观察器
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 为卡片元素添加动画
    const animatedElements = document.querySelectorAll(
        '.toc-item, .archive-item, .news-item, .platform-card, .stat-item, .honor-item'
    );
    
    animatedElements.forEach((element, index) => {
        // 设置初始状态
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease ' + (index * 0.1) + 's';
        
        // 添加到观察器
        observer.observe(element);
    });
}

// 移动端菜单切换（如果需要）
function initMobileMenu() {
    const header = document.querySelector('.site-header');
    
    // 检查是否为移动设备
    if (window.innerWidth <= 768) {
        // 可以在这里添加移动端菜单逻辑
        // 例如：汉堡菜单、侧边栏等
    }
}

// 侧边栏链接点击效果
document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // 移除其他链接的激活状态
        document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
        
        // 添加当前链接的激活状态
        this.classList.add('active');
        
        // 可以在这里加载相应内容
    });
});

// 年份链接点击效果
document.querySelectorAll('.year-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // 移除其他链接的激活状态
        document.querySelectorAll('.year-link').forEach(l => l.style.background = '#f5f5f5');
        document.querySelectorAll('.year-link').forEach(l => l.style.color = '#333');
        
        // 添加当前链接的激活状态
        this.style.background = '#8B0000';
        this.style.color = 'white';
        
        // 可以在这里加载对应年份的期刊
    });
});

// 平台卡片点击效果
document.querySelectorAll('.platform-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h3').textContent;
        
        if (title === '作者投稿系统') {
            alert('即将打开作者投稿系统...\n（这是演示功能）');
        } else if (title === '专家审稿系统') {
            alert('即将打开专家审稿系统...\n（这是演示功能）');
        } else if (title === '编辑办公系统') {
            alert('即将打开编辑办公系统...\n（这是演示功能）');
        }
    });
});

// 目录项点击效果
document.querySelectorAll('.toc-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const title = this.closest('.toc-item').querySelector('.toc-title').textContent;
        
        alert('查看文章摘要：\n' + title + '\n\n（这是演示功能）');
    });
});

// 过刊项点击效果
document.querySelectorAll('.archive-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const title = this.closest('.archive-item').querySelector('h4').textContent;
        
        alert('查看过刊详情：\n' + title + '\n\n（这是演示功能）');
    });
});

// 新闻项点击效果
document.querySelectorAll('.news-content a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const title = this.textContent;
        
        alert('查看新闻详情：\n' + title + '\n\n（这是演示功能）');
    });
});

// 工具函数：防抖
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

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 控制台欢迎信息
console.log('%c《法海》期刊官网', 'color: #8B0000; font-size: 24px; font-weight: bold;');
console.log('%c法学学术期刊官方网站', 'color: #333; font-size: 14px;');
console.log('%c© 2026 中国法学杂志社', 'color: #666; font-size: 12px;');