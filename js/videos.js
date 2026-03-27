// Video Manager for Main Site
let videos = JSON.parse(localStorage.getItem('schoolVideos')) || [];

function loadVideosToSite(containerSelector = '#videos .video') {
  const videoSection = document.querySelector(containerSelector);
  if (videos.length === 0) {
    videoSection.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-light);">لا توجد فيديوهات حالياً. استخدم لوحة الإدارة لإضافتها.</p>';
    return;
  }

  videoSection.innerHTML = videos.map((video) => `

    <div class="media-item video-item" data-id="${video.id}">
      <video src="${video.path}" controls preload="metadata" poster="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=320" style="width:100%; height:250px; object-fit: cover; border-radius: var(--border-radius);">
        متصفحك لا يدعم تشغيل الفيديو.
      </video>
      <h4>${video.title || 'فيديو مدرسي'}</h4>
      <button class="like-btn" title="إعجاب">
        <i class="far fa-heart"></i> <span class="like-count">0</span>
      </button>
    </div>
  `).join('');

  // Init likes after render
  setTimeout(() => window.initVideoLikes(), 100);

  // Intersection Observer for lazy load
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const video = entry.target.querySelector('video');
        video.play().catch(() => {}); // Autoplay optional
      }
    });
  });
  document.querySelectorAll(`${containerSelector} video`).forEach(vid => videoObserver.observe(vid));
}

// Load on page ready
document.addEventListener('DOMContentLoaded', loadVideosToSite);
