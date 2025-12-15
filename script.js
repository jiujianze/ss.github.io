// 移动端菜单切换
document.getElementById('menuToggle').addEventListener('click', function() {
    document.getElementById('navLinks').classList.toggle('active');
});

// 点击菜单项后关闭移动端菜单
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        document.getElementById('navLinks').classList.remove('active');
        
        // 更新活动菜单项
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// 图片加载错误处理
document.querySelectorAll('.photo-img').forEach(img => {
    img.addEventListener('error', function() {
        // 根据图片alt文本生成不同的占位图
        const altText = this.alt || '旅行图片';
        const color = altText.includes('已打卡') ? 'E6F3FF' : 
                     altText.includes('待解锁') ? 'FFF2E6' : 'F5F5F5';
        const textColor = altText.includes('已打卡') ? '4a90e2' : 
                         altText.includes('待解锁') ? 'e67e22' : '777';
        
        this.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="100%" height="100%" fill="#${color}"/><text x="50%" y="45%" font-family="Arial" font-size="18" fill="#${textColor}" text-anchor="middle">${altText}</text><text x="50%" y="60%" font-family="Arial" font-size="14" fill="#999" text-anchor="middle">请在此处添加图片</text></svg>`;
    });
});

// 页面加载完成后的简单动画
window.addEventListener('load', function() {
    document.querySelector('.cover-section').style.opacity = '1';
    document.querySelector('.content-section').style.opacity = '1';
    
    // 为图片卡片添加延迟显示效果
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // 滚动时更新活动导航项
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section, .section-anchor');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 100) {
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
});

// 图片显示优化提示
console.log("旅行足迹地图网页已加载");
console.log("图片显示优化说明：");
console.log("1. 所有图片已添加 max-width: 100% 属性，确保自适应不溢出");
console.log("2. 图片容器使用 object-fit: cover 保持比例");
console.log("3. 建议使用分辨率≥72dpi的图片，最小宽度建议为400px");
console.log("4. 图片路径请按示例格式放置在'图片素材'文件夹中");
console.log("5. 导航栏锚点链接已优化，可以正常跳转到对应区域");