/* Costruisce i video YouTube da <figure class="yt" data-id data-title>. Miniatura sempre, iframe solo al clic. */
(function () {
  var en = document.documentElement.lang === 'en';
  function build(f) {
    var id = f.getAttribute('data-id'), t = f.getAttribute('data-title') || 'Video';
    if (!id) return;
    var box = document.createElement('div'); box.className = 'yt__box';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'yt__btn';
    b.style.backgroundImage = 'url(https://img.youtube.com/vi/' + id + '/hqdefault.jpg)';
    b.setAttribute('aria-label', (en ? 'Play: ' : 'Riproduci: ') + t);
    b.addEventListener('click', function () {
      var i = document.createElement('iframe');
      i.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      i.title = t; i.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
      i.setAttribute('allowfullscreen', ''); box.replaceChild(i, b);
    });
    box.appendChild(b);
    var c = document.createElement('figcaption'); c.className = 'yt__cap';
    c.innerHTML = '<span></span><a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + id + '">' + (en ? 'Watch on YouTube' : 'Guarda su YouTube') + '</a>';
    c.firstChild.textContent = t;
    f.appendChild(box); f.appendChild(c);
  }
  function go() { var l = document.querySelectorAll('figure.yt[data-id]'); for (var k = 0; k < l.length; k++) build(l[k]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
