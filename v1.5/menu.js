// Mockup navigation: mobile menu toggle and Services dropdown (click/keyboard; hover handled in CSS on desktop).
document.querySelectorAll('[data-menu-toggle]').forEach(function (btn) {
  var nav = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });
});
document.querySelectorAll('.sub-btn').forEach(function (btn) {
  var li = btn.closest('.has-sub');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    li.classList.toggle('is-open', !open);
  });
  li.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { btn.setAttribute('aria-expanded', 'false'); li.classList.remove('is-open'); btn.focus(); }
  });
});
