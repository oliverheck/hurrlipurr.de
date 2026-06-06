document.querySelector('.nav-toggle').addEventListener('click', function () {
  document.querySelector('nav ul').classList.toggle('open');
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxPrev = lightbox.querySelector('.lightbox-prev');
const lightboxNext = lightbox.querySelector('.lightbox-next');
const imgs = Array.from(document.querySelectorAll('figure.photo img'));
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = imgs[index].src;
  lightboxImg.alt = imgs[index].alt;
  lightbox.classList.add('open');
  lightbox.removeAttribute('aria-hidden');
  const multi = imgs.length > 1;
  lightboxPrev.hidden = !multi;
  lightboxNext.hidden = !multi;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function navigate(dir) {
  currentIndex = (currentIndex + dir + imgs.length) % imgs.length;
  lightboxImg.src = imgs[currentIndex].src;
  lightboxImg.alt = imgs[currentIndex].alt;
}

imgs.forEach(function (img, i) {
  img.addEventListener('click', function () { openLightbox(i); });
});

lightbox.addEventListener('click', closeLightbox);
lightboxImg.addEventListener('click', function (e) { e.stopPropagation(); });

lightboxPrev.addEventListener('click', function (e) { e.stopPropagation(); navigate(-1); });
lightboxNext.addEventListener('click', function (e) { e.stopPropagation(); navigate(1); });

document.addEventListener('keydown', function (e) {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigate(-1);
  if (e.key === 'ArrowRight') navigate(1);
});
