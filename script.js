// Modal Image Handler
function openModal(imageSrc) {
  const modalImg = document.getElementById('modalImage');
  if (modalImg) {
    modalImg.src = imageSrc;
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
  }
}

// Tambah blur effect ketika modal terbuka
const imageModal = document.getElementById('imageModal');
if (imageModal) {
  imageModal.addEventListener('show.bs.modal', function () {
    document.body.classList.add('modal-open-blur');
  });

  imageModal.addEventListener('hide.bs.modal', function () {
    document.body.classList.remove('modal-open-blur');
  });
}
