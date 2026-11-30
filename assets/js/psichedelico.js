/* =====================================================================================
   psichedelico.js - sfondo "trip" animato (plasma + onde concentriche) per l'articolo di Hendrix.
   COSA FA: dentro .psi-bg crea un <canvas> a bassa risoluzione (~176 px di larghezza) e ci disegna, pixel per pixel,
   una somma di onde (seni) intorno a 3 centri che girano piano, con una leggera deformazione e i colori che scorrono
   lungo l'arcobaleno in tonalita' chiare (pastello). Il browser lo ingrandisce a tutto schermo: l'ingrandimento
   sfuma i bordi e da' l'effetto morbido, e costa pochissimo (17.000 pixel a fotogramma).
   COSA LEGGE: solo l'elemento .psi-bg dell'articolo. Se manca, non fa nulla. Senza JavaScript restano gli anelli CSS.
   COSA NON TOCCARE: la classe psi-on sul body (la usa psichedelico.css per i pannelli chiari dietro il testo).
   Idea di base: il classico "plasma" della demoscene (somma di seni + tavolozza colori); codice scritto da zero.
   ===================================================================================== */
(function () {
  var box = document.querySelector('.psi-bg');
  if (!box) return;
  var cv = document.createElement('canvas');
  var ctx = cv.getContext && cv.getContext('2d');
  if (!ctx) return;                                   // niente canvas: restano gli anelli CSS
  cv.className = 'psi-canvas';
  cv.setAttribute('aria-hidden', 'true');
  box.insertBefore(cv, box.firstChild);
  document.body.insertBefore(box, document.body.firstChild);   // fuori dal testo: il livello fisso copre tutta la finestra (dentro un pannello con backdrop-filter si ridurrebbe al pannello)
  document.body.classList.add('psi-on');

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, asp, img, px;
  // tavolozza: 360 tonalita' dell'arcobaleno, colori vivaci ma chiari (poi schiariti ancora per pixel)
  var lut = [];
  function hsl2rgb(h, s, l) {
    var a = s * Math.min(l, 1 - l);
    function f(n) { var k = (n + h * 12) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  }
  for (var i = 0; i < 360; i++) lut.push(hsl2rgb(i / 360, 0.95, 0.62));

  function size() {
    W = window.innerWidth < 700 ? 96 : 176;           // telefono: meno pixel, meno batteria
    H = Math.max(48, Math.round(W * window.innerHeight / Math.max(1, window.innerWidth)));
    asp = W / H;
    cv.width = W; cv.height = H;
    img = ctx.createImageData(W, H); px = img.data;
  }

  function draw(t) {
    // tre centri che orbitano piano: da qui partono le onde concentriche
    var c1x = Math.sin(t * 0.37) * 0.42 * asp, c1y = Math.cos(t * 0.29) * 0.32;
    var c2x = Math.cos(t * 0.23 + 2) * 0.46 * asp, c2y = Math.sin(t * 0.41 + 1) * 0.30;
    var c3x = Math.sin(t * 0.19 + 4) * 0.40 * asp, c3y = Math.cos(t * 0.33 + 3) * 0.34;
    var p = 0, y, x;
    for (y = 0; y < H; y++) {
      for (x = 0; x < W; x++) {
        var X = (x / W - 0.5) * asp, Y = y / H - 0.5;
        // leggera deformazione: le onde ondeggiano come in un liquido
        var wx = X + 0.07 * Math.sin(Y * 7 + t * 0.9), wy = Y + 0.07 * Math.cos(X * 7 + t * 0.7);
        var dx1 = wx - c1x, dy1 = wy - c1y, d1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
        var dx2 = wx - c2x, dy2 = wy - c2y, d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        var dx3 = wx - c3x, dy3 = wy - c3y, d3 = Math.sqrt(dx3 * dx3 + dy3 * dy3);
        var r1 = Math.sin(d1 * 26 - t * 3.0);
        var v = r1 + Math.sin(d2 * 19 + t * 2.2) + Math.sin(d3 * 14 - t * 1.6) + Math.sin(wx * 4 + wy * 3 + t * 0.6);
        var h = (((v * 0.11 + d1 * 0.5 + t * 0.05) % 1) + 1) % 1;
        var c = lut[(h * 360) | 0];
        // anelli: dove l'onda e' bassa il colore si schiarisce verso il bianco (piu' leggibile, piu' "pastello")
        var m = 0.30 + 0.30 * (0.5 - 0.5 * r1);
        px[p++] = c[0] + (255 - c[0]) * m;
        px[p++] = c[1] + (255 - c[1]) * m;
        px[p++] = c[2] + (255 - c[2]) * m;
        px[p++] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  size();
  if (reduce) { draw(8); window.addEventListener('resize', function () { size(); draw(8); }); return; }

  var last = 0;
  function loop(ms) {
    if (ms - last > 33) { last = ms; draw(ms * 0.001); }   // circa 30 fotogrammi al secondo
    window.requestAnimationFrame(loop);
  }
  window.requestAnimationFrame(loop);
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 200); });
})();
