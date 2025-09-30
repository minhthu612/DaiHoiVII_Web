// Khởi tạo hiệu ứng AOS (Animation On Scroll)
AOS.init({
  duration: 1000,
  once: true // Chỉ chạy 1 lần
});

// Smooth scroll khi bấm menu
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Xử lý navbar khi cuộn trang
const navbar = document.querySelector('.navbar');
const originalPadding = '20px 50px';
const scrolledPadding = '10px 50px';

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(0, 0, 0, 0.85)';
    navbar.style.padding = scrolledPadding;
    navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
  } else {
    navbar.style.background = 'rgba(0, 0, 0, 0.4)';
    navbar.style.padding = originalPadding;
    navbar.style.boxShadow = 'none';
  }

  // Thanh tiến trình cuộn trang
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById('progressBar').style.width = scrollPercent + "%";
});

// Nút Dark Mode toggle
document.addEventListener("DOMContentLoaded", () => {
  const darkBtn = document.querySelector('.dark-btn');
  if (darkBtn) {
    darkBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      darkBtn.textContent = document.body.classList.contains('dark-mode')
        ? "☀️ Sáng"
        : "🌙 Tối";
    });
  }
});

