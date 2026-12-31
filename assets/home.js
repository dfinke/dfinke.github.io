(() => {
  const desktop = matchMedia('(min-width: 1150px)');
  const preview = document.querySelector('#latest figure');
  const thumbnail = preview.querySelector('.thumbnail');
  const title = preview.querySelector('figcaption');
  const caption = preview.querySelector(':scope > p');
  let active;

  function hide() {
    active = null;
    preview.classList.remove('visible');
  }

  function show(link) {
    if (!desktop.matches) return;
    active = link;
    preview.classList.remove('visible');

    function display(content) {
      if (active !== link) return;
      thumbnail.replaceChildren(...(content ? [content] : []));
      title.textContent = link.dataset.title;
      caption.textContent = link.dataset.caption;
      preview.classList.add('visible');
    }

    if (!link.dataset.image) {
      display(link.parentElement.querySelector('template').content.cloneNode(true));
      return;
    }
    const image = new Image();
    image.alt = '';
    image.onload = () => display(image);
    image.onerror = () => display();
    image.src = link.dataset.image;
  }

  document.querySelectorAll('#latest a[data-title]').forEach(link => {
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
