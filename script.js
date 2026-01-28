// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 1. 手机端菜单切换
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');
  menuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    // 切换菜单图标（汉堡/叉号）
    this.querySelector('i').classList.toggle('fa-bars');
    this.querySelector('i').classList.toggle('fa-times');
  });

  // 点击导航链接关闭手机菜单
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      navLinks.classList.remove('active');
      menuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
    });
  });

  // 2. 作品分类筛选
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workItems = document.querySelectorAll('.work-item');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // 移除所有按钮的active类
      filterBtns.forEach(b => b.classList.remove('active'));
      // 为当前按钮添加active类
      this.classList.add('active');
      // 获取筛选类别
      const filter = this.getAttribute('data-filter');
      
      // 筛选作品
      workItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || filter === category) {
          item.style.display = 'block';
          // 添加入场动画
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 100);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 3. 平滑滚动（适配所有锚点链接）
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // 偏移80px避开导航栏
          behavior: 'smooth'
        });
      }
    });
  });

  // 4. 导航栏滚动效果（滚动时变窄）
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
      navbar.style.padding = '10px 0';
      navbar.style.backgroundColor = 'rgba(255,255,255,0.95)';
    } else {
      navbar.style.padding = '15px 0';
      navbar.style.backgroundColor = 'white';
    }
  });
});

// 5. 视频播放弹窗函数（全局可用）
function playVideo(title, videoUrl) {
  const modal = document.getElementById('videoModal');
  const modalTitle = document.getElementById('modalTitle');
  const videoContainer = document.getElementById('videoContainer');
  
  // 设置弹窗标题和视频地址
  modalTitle.innerText = title;
  videoContainer.innerHTML = `<iframe src="${videoUrl}" allowfullscreen="true"></iframe>`;
  
  // 显示弹窗
  modal.style.display = 'flex';
  // 禁止页面滚动
  document.body.style.overflow = 'hidden';
}

// 6. 关闭视频弹窗函数
function closeVideo() {
  const modal = document.getElementById('videoModal');
  const videoContainer = document.getElementById('videoContainer');
  
  // 清空视频容器
  videoContainer.innerHTML = '';
  // 隐藏弹窗
  modal.style.display = 'none';
  // 恢复页面滚动
  document.body.style.overflow = 'auto';
}

// 点击弹窗空白处关闭视频
document.getElementById('videoModal').addEventListener('click', function(e) {
  if (e.target === this) {
    closeVideo();
  }
});

// 按ESC键关闭视频
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeVideo();
  }
});