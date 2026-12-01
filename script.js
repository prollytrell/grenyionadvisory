// Mobile menu
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }
})();

// Confirmation after a Tally form redirects back with ?submitted=true
(function () {
  var params = new URLSearchParams(window.location.search);
  if (params.get('submitted') !== 'true') return;

  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.innerHTML =
    '<button type="button" aria-label="Close">✕</button>' +
    '<strong>Request received</strong>' +
    'I\'ll review your answers and follow up by email shortly. Check spam or junk if you don\'t see the confirmation.';
  document.body.appendChild(toast);
  requestAnimationFrame(function () { toast.classList.add('show'); });

  function close() { toast.classList.remove('show'); setTimeout(function () { toast.remove(); }, 300); }
  toast.querySelector('button').onclick = close;
  setTimeout(close, 12000);

  window.history.replaceState({}, document.title, window.location.pathname);
})();
