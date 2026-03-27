// Interactions Manager for Likes (Anonymous via localStorage sessionId)

const SESSION_ID = localStorage.getItem('likeSessionId') || crypto.randomUUID();
localStorage.setItem('likeSessionId', SESSION_ID);

async function getInteraction(mediaType, mediaId) {
  const store = mediaType === 'photo' ? 'photoInteractions' : 'videoInteractions';
  const key = mediaType === 'photo' ? 'photoId' : 'videoId';
  let data = await window.schoolDB.get(store, mediaId);
  if (!data) {
    data = { [key]: mediaId, likes: 0, likedUsers: [] };
    await window.schoolDB.updateInteraction(store, data);
  }
  return data;
}

async function toggleLike(mediaType, mediaId, likeBtn) {
  const data = await getInteraction(mediaType, mediaId);
  const wasLiked = data.likedUsers.includes(SESSION_ID);
  if (wasLiked) {
    data.likes -= 1;
    data.likedUsers = data.likedUsers.filter(id => id !== SESSION_ID);
    likeBtn.classList.remove('liked');
    likeBtn.innerHTML = `<i class="far fa-heart"></i> ${data.likes}`;
  } else {
    data.likes += 1;
    data.likedUsers.push(SESSION_ID);
    likeBtn.classList.add('liked');
    likeBtn.innerHTML = `<i class="fas fa-heart"></i> ${data.likes}`;
    // Pulse animation
    likeBtn.style.animation = 'pulseGlow 0.5s ease';
    setTimeout(() => likeBtn.style.animation = '', 500);
  }
  await window.schoolDB.updateInteraction(store, data);
}

function initLikes(container, mediaType) {
  container.querySelectorAll('.media-item').forEach(async (item) => {
    const mediaId = parseInt(item.dataset.id);
    const likeBtn = item.querySelector('.like-btn');
    if (!likeBtn) return;
    
    const data = await getInteraction(mediaType, mediaId);
    const liked = data.likedUsers.includes(SESSION_ID);
    const icon = liked ? 'fas' : 'far';
    likeBtn.innerHTML = `<i class="${icon} fa-heart"></i> ${data.likes}`;
    if (liked) likeBtn.classList.add('liked');
    
    likeBtn.addEventListener('click', () => toggleLike(mediaType, mediaId, likeBtn));
  });
}

// Export for use in pages
window.initPhotoLikes = () => initLikes(document.querySelector('#gallery .gallery'), 'photo');
window.initVideoLikes = () => initLikes(document.querySelector('#videos .video'), 'video');
