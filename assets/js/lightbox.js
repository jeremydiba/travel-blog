(function () {
  'use strict';

  var overlay  = document.getElementById('lightbox-overlay');
  if (!overlay) return;

  var img      = document.getElementById('lightbox-img');
  var caption  = document.getElementById('lightbox-caption');
  var triggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
  var current  = 0;

  function show(index) {
    current = index;
    var t = triggers[index];
    img.src              = t.getAttribute('href');
    img.alt              = t.dataset.caption || '';
    caption.textContent  = t.dataset.caption || '';
    overlay.hidden       = false;
  }

  function close() {
    overlay.hidden = true;
    img.src = '';
  }

  triggers.forEach(function (t, i) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
    });
  });

  overlay.querySelector('.lightbox-close').addEventListener('click', close);

  overlay.querySelector('.lightbox-prev').addEventListener('click', function () {
    show((current - 1 + triggers.length) % triggers.length);
  });

  overlay.querySelector('.lightbox-next').addEventListener('click', function () {
    show((current + 1) % triggers.length);
  });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', function (e) {
    if (overlay.hidden) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  show((current - 1 + triggers.length) % triggers.length);
    if (e.key === 'ArrowRight') show((current + 1) % triggers.length);
  });
}());
