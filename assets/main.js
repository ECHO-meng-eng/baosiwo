const toggle = document.querySelector('header button')
const links = [...document.querySelectorAll('nav a')]
const sections = links.map(link => document.querySelector(link.hash))
function highlight() {
  const last = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
  const current = last ? sections.at(-1) : sections.filter(s => s.getBoundingClientRect().top <= 90).pop()
  links.forEach((a,i) => sections[i] === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'))
}
toggle.onclick = () => toggle.setAttribute('aria-expanded',toggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click',e => {
  if(e.target !== toggle) toggle.setAttribute('aria-expanded','false')
})
document.addEventListener('keydown',e => {
  if(e.key === 'Escape') toggle.setAttribute('aria-expanded','false')
})
const filters = document.querySelectorAll('[data-group]')
filters.forEach(button => button.onclick = () => {
  filters.forEach(b => b.setAttribute('aria-pressed',b === button))
  const group = button.dataset.group
  document.querySelectorAll('[data-type]').forEach(card => card.hidden = group !== 'all' && card.dataset.type !== group)
  highlight()
})
addEventListener('scroll',highlight,{passive:true})
addEventListener('resize',highlight)
highlight()
