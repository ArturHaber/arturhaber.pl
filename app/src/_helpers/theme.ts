export const THEME_STORAGE_KEY = 'theme'

export type Theme = 'light' | 'dark'

export const FONT_STORAGE_KEY = 'font-scale'
export const CONTRAST_STORAGE_KEY = 'contrast'

export const FONT_SCALES = [87.5, 100, 112.5, 125, 150] as const
export const DEFAULT_FONT_SCALE = 1

const FONT_SCALES_FOR_SCRIPT = [...FONT_SCALES]

export const themeScript = `(function () {
  var root = document.documentElement
  var media = window.matchMedia('(prefers-color-scheme: dark)')
  var stored = null
  try { stored = localStorage.getItem('${THEME_STORAGE_KEY}') } catch (e) {}
  var apply = function (theme) { root.dataset.theme = theme }
  apply(stored === 'light' || stored === 'dark' ? stored : media.matches ? 'dark' : 'light')
  media.addEventListener('change', function (event) {
    var current = null
    try { current = localStorage.getItem('${THEME_STORAGE_KEY}') } catch (e) {}
    if (current !== 'light' && current !== 'dark') apply(event.matches ? 'dark' : 'light')
  })
  try {
    var scale = parseInt(localStorage.getItem('${FONT_STORAGE_KEY}'), 10)
    var scales = ${JSON.stringify(FONT_SCALES_FOR_SCRIPT)}
    if (scales[scale]) root.style.fontSize = scales[scale] + '%'
    if (localStorage.getItem('${CONTRAST_STORAGE_KEY}') === 'high') root.dataset.contrast = 'high'
  } catch (e) {}
  root.classList.add('js')
  setTimeout(function () { if (!root.classList.contains('gsap-ready')) root.classList.remove('js') }, 2500)
})()`
