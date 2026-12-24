(() => {
  const modal = document.getElementById('screenshot-modal');
  if (!modal) return;

  const modalImg = document.getElementById('screenshot-modal-img');
  const modalTitle = document.getElementById('screenshot-modal-title');
  const modalCaption = document.getElementById('screenshot-modal-caption');
  const closeBtn = document.getElementById('screenshot-modal-close');
  const navEl = document.getElementById('screenshot-modal-nav');
  const prevBtn = document.getElementById('screenshot-prev');
  const nextBtn = document.getElementById('screenshot-next');
  const counterEl = document.getElementById('screenshot-counter');

  let lastTrigger = null;
  let images = [];
  let currentIndex = 0;

  const parseImages = (trigger) => {
    const rawList = trigger.dataset.images;
    if (rawList) {
      try {
        const parsed = JSON.parse(rawList);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      } catch {
        const split = rawList
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
        if (split.length) return split;
      }
    }
    return trigger.dataset.image ? [trigger.dataset.image] : [];
  };

  const renderSlide = () => {
    const src = images[currentIndex] || '';
    modalImg.src = src;
    modalImg.alt = `${modalTitle.textContent} (${currentIndex + 1} dari ${images.length})`;

    if (navEl) {
      const hasMultiple = images.length > 1;
      navEl.classList.toggle('hidden', !hasMultiple);
      navEl.classList.toggle('flex', hasMultiple);
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${images.length}`;
      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === images.length - 1;
    }
  };

  const openModal = (trigger) => {
    lastTrigger = trigger;
    images = parseImages(trigger);
    currentIndex = 0;

    modalTitle.textContent = trigger.dataset.title || 'Preview UI';
    modalCaption.textContent = trigger.dataset.caption || '';
    renderSlide();

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modalImg.src = '';
    images = [];
    currentIndex = 0;
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  prevBtn?.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderSlide();
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (currentIndex < images.length - 1) {
      currentIndex += 1;
      renderSlide();
    }
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-preview-trigger]');
    if (trigger) {
      e.preventDefault();
      openModal(trigger);
      return;
    }

    if (e.target === modal || e.target.closest('#screenshot-modal-close')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && currentIndex > 0) {
      currentIndex -= 1;
      renderSlide();
    }
    if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
      currentIndex += 1;
      renderSlide();
    }
  });
})();
