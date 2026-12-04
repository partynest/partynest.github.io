/* PartyNest: "Decorations" dropdown (works with hover on desktop, tap on phones, Esc to close) */
(function () {
  var dd = document.querySelector('.nav-dd');
  if (!dd) { return; }
  var btn = dd.querySelector('.nav-dd-toggle');
  function setOpen(open) {
    dd.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!dd.classList.contains('open'));
  });
  dd.addEventListener('mouseleave', function () { setOpen(false); });
  document.addEventListener('click', function (e) {
    if (!dd.contains(e.target)) { setOpen(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dd.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
})();
