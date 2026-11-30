/* Costruisce i video YouTube da <figure class="yt" data-id|data-list data-title>. Miniatura (per data-id subito, per data-list presa dal primo video della playlist via oEmbed), iframe solo al clic.
   data-list = playlist: per un canale, "UU"+ID senza "UC" = tutti i caricamenti (si aggiorna da solo), "UULP"+ID senza "UC" = i piu' popolari. */
(function () {
  var en = document.documentElement.lang === 'en';
  function setThumb(btn, url) { btn.style.backgroundImage = 'url(' + url + ')'; btn.classList.remove('yt__btn--list'); }
  function build(f) {
    var id = f.getAttribute('data-id'), list = f.getAttribute('data-list'), t = f.getAttribute('data-title') || 'Video';
    if (!id && !list) return;
    var box = document.createElement('div'); box.className = 'yt__box';
    var b = document.createElement('button'); b.type = 'button'; b.className = 'yt__btn' + (id ? '' : ' yt__btn--list');
    if (id) setThumb(b, 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg');
    b.setAttribute('aria-label', (en ? 'Play: ' : 'Riproduci: ') + t);
    var playId = id; /* id del video da aprire al clic: per le playlist si aggiorna quando arriva il primo video reale */
    b.addEventListener('click', function () {
      var i = document.createElement('iframe');
      i.src = 'https://www.youtube-nocookie.com/embed/' + (playId ? playId + '?' : 'videoseries?list=' + encodeURIComponent(list) + '&') + 'autoplay=1&rel=0';
      i.title = t; i.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
      i.setAttribute('allowfullscreen', ''); box.replaceChild(i, b);
    });
    if (!id) {
      var lb = document.createElement('span'); lb.className = 'yt__lbl'; lb.textContent = t; b.appendChild(lb);
      /* Anteprima vera per le playlist: prende il primo video via oEmbed (nessuna chiave API richiesta). */
      var playlistUrl = 'https://www.youtube.com/playlist?list=' + encodeURIComponent(list);
      fetch('https://noembed.com/embed?url=' + encodeURIComponent(playlistUrl))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.thumbnail_url) setThumb(b, data.thumbnail_url);
          if (data && data.url) {
            var m = data.url.match(/[?&]v=([^&]+)/);
            if (m) playId = m[1];
          }
        })
        .catch(function () {});
    }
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
