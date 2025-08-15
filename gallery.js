// Preload some example images for demo look
const preloadImages = [
  { url: 'https://picsum.photos/id/1015/400/300', caption: 'Mountain View' },
  { url: 'https://picsum.photos/id/1025/400/500', caption: 'Cute Puppy' },
  { url: 'https://picsum.photos/id/1035/400/350', caption: 'Forest Path' },
  { url: 'https://picsum.photos/id/1041/400/450', caption: 'Sunny Beach' },
  { url: 'https://picsum.photos/id/1059/400/400', caption: 'City Skyline' },
  { url: 'https://picsum.photos/id/1069/400/320', caption: 'Desert Road' }
];

const gallery = document.getElementById('gallery-grid');

function addImage(url, caption) {
  const fig = document.createElement('figure');
  fig.innerHTML = `
    <button class="remove-btn">×</button>
    <img src="${url}" alt="${caption}" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Error'">
    <figcaption>${caption}</figcaption>
  `;
  gallery.appendChild(fig);
}

// Load preloaded images
preloadImages.forEach(img => addImage(img.url, img.caption));

// Handle add image form
document.getElementById('img-form').addEventListener('submit', e => {
  e.preventDefault();
  const url = document.getElementById('img-url').value.trim();
  const caption = document.getElementById('img-caption').value.trim();
  if (url && caption) {
    addImage(url, caption);
    e.target.reset();
  }
});

// Remove image
gallery.addEventListener('click', e => {
  if (e.target.classList.contains('remove-btn')) {
    e.target.parentElement.remove();
  }
});

// Lightbox functionality
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

gallery.addEventListener('click', e => {
  if (e.target.tagName === 'IMG') {
    lightbox.style.display = 'flex';
    lightboxImg.src = e.target.src;
    lightboxCaption.textContent = e.target.nextElementSibling.textContent;
  }
});

document.querySelector('.close').addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});
