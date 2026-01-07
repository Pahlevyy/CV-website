const carousel = document.getElementById('experienceCarousel');
const parent = document.querySelector('.parent');
const backgrounds = ['./image/5.jpg', './image/bg2.jpg', './image/background.jpg'];

carousel.addEventListener('slid.bs.carousel', function (event) {
  const slideIndex = event.to;
  parent.style.backgroundImage = `url('${backgrounds[slideIndex]}')`;
});

function openModal(imageSrc) {
  document.getElementById('modalImage').src = imageSrc;
  const modal = new bootstrap.Modal(document.getElementById('imageModal'));
  modal.show();
}

// Add blur effect when modal is shown
document.getElementById('imageModal').addEventListener('show.bs.modal', function () {
  document.body.classList.add('modal-open-blur');
});

// Remove blur effect when modal is hidden
document.getElementById('imageModal').addEventListener('hide.bs.modal', function () {
  document.body.classList.remove('modal-open-blur');
});
