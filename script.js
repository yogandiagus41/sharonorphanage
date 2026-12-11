(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  var toTop = document.querySelector('.to-top');

  // Menu mobile
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  // Bayangan navbar + tombol kembali ke atas saat discroll
  function onScroll() {
    header.classList.toggle('scrolled', scrollY > 10);
    toTop.hidden = scrollY < 400;
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
