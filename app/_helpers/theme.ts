export const THEME_STORAGE_KEY = 'theme'

export type Theme = 'light' | 'dark'

/**
 * Runs before the first paint (inlined in <head>), so the page never flashes the wrong theme.
 * Also marks the document with `.js`; animated elements are pre-hidden only when that class is present.
 * If GSAP has not started within the timeout, `.js` is removed and the content shows up anyway.
 */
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
  root.classList.add('js')
  setTimeout(function () { if (!root.classList.contains('gsap-ready')) root.classList.remove('js') }, 2500)
})()`
