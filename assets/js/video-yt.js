/* Costruisce i video YouTube da <figure class="yt" data-id|data-list data-title>. Miniatura (solo per data-id), iframe solo al clic.
   data-list = playlist: per un canale, "UU"+ID senza "UC" = tutti i caricamenti (si aggiorna da solo), "UULP"+ID senza "UC" = i piu' popolari. */
(function () {
  var en = document.documentElement.lang === 'en';
  function build(f) {
    var id = f.getAttribute('data-id'), list = f.getAttribute('data-list'), t = f.getAttribute('data-title') || 'Video';
    if (!id && !list) return;
    var box = document.createElement('div'); box.className = 'yt__box';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'yt__btn' + (id ? '' : ' yt__btn--list');
    if (id) b.style.backgroundImage = 'url(https://img.youtube.com/vi/' + id + '/hqdefault.jpg)';
    b.setAttribute('aria-label', (en ? 'Play: ' : 'Riproduci: ') + t);
    b.addEventListener('click', function () {
      var i = document.createElement('iframe');
      i.src = 'https://www.youtube-nocookie.com/embed/' + (id ? id + '?' : 'videoseries?list=' + encodeURIComponent(list) + '&') + 'autoplay=1&rel=0';
      i.title = t; i.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
      i.setAttribute('allowfullscreen', ''); box.replaceChild(i, b);
    });
    if (!id) { var lb = document.createElement('span'); lb.className = 'yt__lbl'; lb.textContent = t; b.appendChild(lb); }
    box.appendChild(b);
    var c = document.createElement('figcaption'); c.className = 'yt__cap';
    var href = id ? 'https://www.youtube.com/watch?v=' + id : 'https://www.youtube.com/playlist?list=' + encodeURIComponent(list);
    c.innerHTML = '<span></span><a target="_blank" rel="noopener" href="' + href + '">' + (en ? 'Watch on YouTube' : 'Guarda su YouTube') + '</a>';
    c.firstChild.textContent = t;
    f.appendChild(box); f.appendChild(c);
  }
  function go() { var l = document.querySelectorAll('figure.yt'); for (var k = 0; k < l.length; k++) build(l[k]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
