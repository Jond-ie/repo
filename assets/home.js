(function () {
  // copy the repo address
  var copy = document.getElementById('copy');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(document.getElementById('repo-url').textContent).then(function () {
        copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy address'; }, 1600);
      });
    });
  }
  // sileo:// and zbra:// only open on an iPhone or iPad
  var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!ios) document.getElementById('desktop-note').hidden = false;
  // find a tweak: filters rows by name and line, hides empty categories
  var q = document.getElementById('q'), empty = document.getElementById('empty');
  var cards = [].slice.call(document.querySelectorAll('.card')), cats = [].slice.call(document.querySelectorAll('.cat'));
  q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase(), any = false;
    cards.forEach(function (c) { var hit = !t || c.textContent.toLowerCase().indexOf(t) > -1; c.hidden = !hit; any = any || hit; });
    cats.forEach(function (s) { s.hidden = !s.querySelector('.card:not([hidden])'); });
    empty.hidden = any;
  });
})();
