(function () {
  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function init(el) {
    if (el.hasAttribute('data-hw-ready')) return;
    el.setAttribute('data-hw-ready', '');
    var start = Number(el.getAttribute('data-start')) || 0;
    var end = Number(el.getAttribute('data-end')) || 0;
    var now = Date.now();
    var title = el.querySelector('[data-hw-ann-title]');
    var count = el.querySelector('[data-hw-ann-count]');

    if (end && now > end) {
      el.hidden = true;
      return;
    }
    if (start && now >= start) {
      var live = title && title.getAttribute('data-live');
      if (live) {
        title.textContent = live;
        el.setAttribute('aria-label', live);
      }
      if (count) count.remove();
      return;
    }
    if (count && !(start > now)) {
      count.remove();
      return;
    }
    if (count) {
      var ms = start - now;
      count.querySelector('[data-d]').textContent = pad(Math.floor(ms / 864e5));
      count.querySelector('[data-h]').textContent = pad(Math.floor(ms / 36e5) % 24);
      count.querySelector('[data-m]').textContent = pad(Math.floor(ms / 6e4) % 60);
      count.classList.add('is-ready');
    }
  }

  function initAll() {
    document.querySelectorAll('[data-hw-ann]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
