// Click any screenshot to open it full size. Esc, click or the close button closes it.
(function () {
  var imgs = document.querySelectorAll('.moldura img, figure img')
  if (!imgs.length) return
  var box = document.createElement('div')
  box.className = 'zoom'
  box.setAttribute('role', 'dialog')
  box.setAttribute('aria-modal', 'true')
  box.hidden = true
  box.innerHTML = '<button class="zoom-x" aria-label="Close">&times;</button><img alt="">'
  document.body.appendChild(box)
  var big = box.querySelector('img')
  function close() { box.hidden = true; document.body.classList.remove('zoom-on') }
  function open(src, alt) { big.src = src; big.alt = alt || ''; box.hidden = false; document.body.classList.add('zoom-on') }
  imgs.forEach(function (im) {
    im.classList.add('zoomable')
    im.tabIndex = 0
    im.addEventListener('click', function () { open(im.currentSrc || im.src, im.alt) })
    im.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(im.currentSrc || im.src, im.alt) })
  })
  box.addEventListener('click', close)
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close() })
})()
