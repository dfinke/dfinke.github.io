(() => {
  const desktop = matchMedia('(min-width: 1150px)');
  const preview = document.querySelector('#latest figure');
  const image = preview.querySelector('img');

  function hide() {
    preview.classList.remove('visible');
    image.onload = null;
  }

  function show(link) {
    hide();
    if (!desktop.matches) return;
    image.onload = () => {
      preview.querySelector('figcaption').textContent = link.dataset.title;
      preview.querySelector('p').textContent = link.dataset.caption;
      preview.classList.add('visible');
    };
    image.src = link.dataset.image;
  }

  document.querySelectorAll('#latest a[data-image]').forEach(link => {
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') show(link);
    });
    link.addEventListener('pointerleave', hide);
    link.addEventListener('focus', () => {
      if (link.matches(':focus-visible')) show(link);
    });
    link.addEventListener('blur', hide);
  });
  desktop.addEventListener('change', hide);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide();
  });
})();
