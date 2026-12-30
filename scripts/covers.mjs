// desenha as capas dos projetos em pixels: node scripts/covers.mjs
import fs from 'node:fs'

const C = { ink: '#1b1a17', night: '#17161a', lead: '#46443e', edge: '#77746c', panel: '#e9e7e1', paper: '#f8f7f2', white: '#fff', orange: '#a83c0a', led: '#d9540f', amber: '#f2b441', green: '#7fb069', blue: '#56616b' }
const W = 160, H = 60

let out = []
const r = (x, y, w, h, c) => out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`)
// caixa com relevo, como as janelas do site
const box = (x, y, w, h, fill = C.panel) => { r(x, y, w, h, C.ink); r(x, y, w - 1, h - 1, C.white); r(x + 1, y + 1, w - 2, h - 2, fill) }
const win = (x, y, w, h, fill) => { box(x, y, w, h, fill); r(x + 2, y + 2, w - 4, 4, C.ink); r(x + w - 6, y + 3, 2, 2, C.panel) }
// seta de um passo para o outro
const arrow = (x, y) => { r(x, y - 1, 7, 2, C.amber); for (let i = 0; i < 4; i++) r(x + 7 + i, y - 4 + i, 1, 8 - 2 * i, C.amber) }

function save(name) {
  const grid = []
  for (let y = 3; y < H; y += 6) for (let x = 3; x < W; x += 6) grid.push(`M${x} ${y}h1v1h-1z`)
  fs.writeFileSync(`public/work/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="480" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges"><rect width="${W}" height="${H}" fill="${C.night}"/><path d="${grid.join('')}" fill="#34323a"/>${out.join('')}</svg>\n`)
  out = []
}

// Ambeer: o copo âncora e os preços que seguem a regra
const glass = (x, y, w, h, beer) => {
  r(x, y, w, h, C.white); r(x + 1, y + 1, w - 2, h - 2, beer)
  r(x, y - 3, w, 4, C.paper); r(x + 2, y - 5, w - 5, 2, C.paper)
  r(x + 3, y + 3, 1, h - 7, C.paper)
}
glass(18, 17, 16, 32, C.amber)
r(34, 23, 5, 2, C.white); r(37, 23, 2, 16, C.white); r(34, 37, 5, 2, C.white)
glass(46, 27, 11, 22, C.led)
r(10, 49, 56, 2, C.edge)
win(84, 8, 62, 44, C.paper)
;[[C.amber, 30, 16], [C.led, 24, 22], [C.orange, 34, 19]].forEach(([c, name, price], i) => {
  const y = 18 + i * 10
  r(89, y, 4, 5, c); r(96, y + 1, name, 3, C.edge); r(141 - price, y, price, 5, i === 1 ? C.orange : C.ink)
})
save('ambeer')

// Realty AI: do anúncio da casa ao carrossel
const house = (x, y, k) => {
  for (let i = 0; i < 7 * k; i++) r(x + 9 * k - i - 1, y + i, 2 * i + 2, 1, C.led)
  r(x + 3 * k, y + 7 * k, 12 * k, 8 * k, C.paper); r(x + 8 * k, y + 10 * k, 3 * k, 5 * k, C.ink)
  r(x + 4 * k, y + 9 * k, 3 * k, 3 * k, C.blue); r(x + 12 * k, y + 9 * k, 2 * k, 3 * k, C.blue)
}
win(10, 10, 46, 40, C.panel); house(15, 18, 2)
arrow(62, 30)
box(80, 14, 18, 32, C.edge); box(132, 14, 18, 32, C.edge)
win(95, 8, 40, 44, C.paper); house(106, 17, 1); r(100, 37, 30, 3, C.ink); r(100, 42, 20, 2, C.edge)
;[0, 1, 2].forEach(i => r(109 + i * 5, 55, 3, 2, i === 1 ? C.amber : C.lead))
save('realty-ai')

// Web Monitoring: o pulso dos serviços e o estado de cada um
win(8, 7, 96, 46, C.night)
for (let x = 14; x < 100; x += 12) r(x, 15, 1, 34, '#34323a')
const pulse = [36, 36, 34, 36, 36, 24, 44, 32, 36, 36, 35, 36, 48, 48, 30, 36, 36, 34, 36, 36, 36]
pulse.forEach((y, i) => {
  const x = 12 + i * 4, next = pulse[i + 1] ?? y, c = y === 48 ? C.led : C.green
  r(x, y, 4, 2, c); if (next !== y) r(x + 3, Math.min(y, next), 2, Math.abs(next - y) + 2, c)
})
;[C.green, C.green, C.led, C.green].forEach((c, i) => {
  const y = 8 + i * 12
  box(112, y, 40, 9); r(116, y + 3, 3, 3, c); r(122, y + 3, 18, 3, C.edge); r(143, y + 3, 5, 3, c)
})
save('web-monitoring')

// Gamertag: várias plataformas, um perfil só
;[[C.led, 8], [C.blue, 24], [C.green, 40]].forEach(([c, y]) => {
  box(10, y, 26, 13); r(14, y + 4, 5, 5, c); r(22, y + 5, 10, 3, C.edge)
  r(38, y + 6, 14, 1, C.lead); r(51, Math.min(y + 6, 30), 1, Math.abs(30 - y - 6) + 1, C.lead)
})
arrow(52, 30)
win(70, 8, 80, 44, C.paper)
box(76, 18, 22, 22, C.blue); r(83, 22, 8, 8, C.paper); r(80, 32, 14, 7, C.paper)
r(104, 19, 34, 4, C.ink); r(104, 26, 24, 3, C.edge)
;[0, 1, 2, 3].forEach(i => box(104 + i * 10, 33, 8, 8, i < 3 ? C.amber : C.panel))
r(76, 45, 68, 3, C.panel); r(76, 45, 46, 3, C.orange)
save('gamertag')
