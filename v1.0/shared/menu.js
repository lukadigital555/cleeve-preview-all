// Mobile navigation toggle for the mockups (production theme will use its own accessible navigation).
document.querySelectorAll('[data-menu-toggle]').forEach(function (btn) {
  var nav = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
});
