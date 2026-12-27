// Concept drawings for enquiries. The geometry is illustrative, without dimensions.
let instance = 0

export function illustration(kind) {
  const prefix = 'tc-' + kind + '-' + ++instance + '-'
  const paint = name => 'url(#' + prefix + name + ')'
  const gradient = (name, stops, direction = '') =>
    `<linearGradient id="${prefix + name}" ${direction}>${stops.map(([offset, color, opacity = 1]) =>
      `<stop offset="${offset}%" stop-color="${color}" stop-opacity="${opacity}"/>`
    ).join('')}</linearGradient>`
  const defs = [
    gradient('gold', [[0,'#b59253'],[13,'#fff5cd'],[27,'#c9a35f'],[49,'#ecd598'],[66,'#997540'],[85,'#ffe5a7'],[100,'#b68b49']]),
    gradient('metal', [[0,'#4e3918'],[4,'#1d1810'],[15,'#65512e'],[22,'#977845'],[31,'#4c391d'],[56,'#14110c'],[68,'#312716'],[80,'#8e6e3c'],[90,'#3b2b15'],[96,'#1e180d'],[100,'#6d5123']]),
    gradient('top', [[0,'#0e0e0e'],[33,'#433622'],[43,'#55432a'],[61,'#241e15'],[90,'#10100f'],[100,'#302716']], 'x2="88%" y2="65%"'),
    gradient('edge', [[0,'#946d30'],[9,'#f9dca0'],[22,'#a6844b'],[45,'#4b3822'],[67,'#93713d'],[79,'#fcecc7'],[89,'#a38452'],[100,'#4e3a1c']]),
    gradient('glass', [[0,'#efcf96',.3],[12,'#f3dbac',.07],[33,'#fff1c4',.16],[41,'#ffe6ad',.04],[69,'#544432',.17],[95,'#f5d399',.22],[100,'#fddeb6',.08]], 'x2="88%" y2="45%"'),
    gradient('panel', [[0,'#614e30'],[10,'#32291d'],[50,'#12100d'],[77,'#261e14'],[98,'#48351c']], 'x2="100%" y2="65%"'),
    `<radialGradient id="${prefix}glow"><stop stop-color="#b48b44" stop-opacity=".23"/><stop offset="1" stop-color="#8f6930" stop-opacity="0"/></radialGradient>`
  ].join('')

  const outline = paint('gold')
  const ellipse = (x,y,rx,ry,fill='none',stroke=outline,width=1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
  const lines = (d,stroke='#c7a86f',width=1,opacity=1,fill='none') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" fill="${fill}"/>`
  const guide = d => `<path d="${d}" stroke="#d7bb7f" stroke-width=".95" stroke-dasharray="4 6" opacity=".54" fill="none"/>`
  const shadow = (y,rx=220,ry=36) => ellipse(280,y,rx,ry,paint('glow'),'none')
  const wall = (y,rx,ry,height,fill) => lines(
    `M${280-rx} ${y}a${rx} ${ry} 0 0 0 ${rx*2} 0v${height}a${rx} ${ry} 0 0 1 -${rx*2} 0Z`,
    outline,1.3,1,paint(fill))
  const lip = (y,rx,ry,fill='top') => [
    wall(y,rx,ry,6,'edge'),
    ellipse(280,y,rx,ry,paint('edge'),outline,1.4),
    ellipse(280,y,rx-5,ry-3,paint(fill),'#583f1a',1.25),
    ellipse(280,y+1,rx-7,ry-4,'none',outline,1)
  ].join('')
  const tin = (y,rx,ry,h) => [
    lip(y+h,rx-3,ry-1),
    wall(y,rx,ry,h,'metal'),
    wall(y+h-6,rx,ry,2,'edge'),
    wall(y+9,rx,ry,3,'edge'),
    lip(y,rx+2,ry)
  ].join('')
  const lid = (y,rx,ry) => [
    wall(y,rx,ry,18,'metal'),
    wall(y+15,rx,ry,3,'edge'),
    lip(y,rx+2,ry),
    ellipse(280,y,rx-18,ry-9,'none','#0f0d07',2.5),
    ellipse(280,y-.6,rx-18,ry-9,'none',outline,1.1),
    ellipse(280,y,rx-23,ry-12,'none',outline,.7)
  ].join('')
  const vacuum = () => [
    shadow(373), tin(252,166,60,70),
    ellipse(280,252,159,56,paint('metal'),outline,1.1),
    lines('M122 247c15-28 79-43 158-43s143 15 158 43c11 29-60 61-158 61s-169-32-158-61Z',outline,.8,1,paint('top')),
    ellipse(280,252,159,56,'none',outline,1.3),
    lines('M133 272c22-26 83-38 147-38s125 12 147 38',outline,1.1,.8),
    lines('M142 278c20-21 77-37 138-37s118 16 138 37',outline,.8,.65),
    guide('M113 119v129m334-129v129M280 184v100M174 160v45M386 160v45'),
    lid(103,170,60)
  ].join('')

  const print = () => [
    shadow(365),tin(259,162,58,56),lid(242,165,59),
    ellipse(280,242,130,44,'none','#e0c999',1),
    guide('M150 103v138m260-138v138M280 149v93'),
    ellipse(280,106,130,44,paint('edge'),outline,1.3),
    ellipse(280,103,130,44,'#151411',outline,1.4),
    ellipse(280,103,121,40,'none',outline,1.6),
    ellipse(280,103,113,37,'none',outline,.9),
    ...[0,6,12].map(offset=>lines(`M216 ${96+offset}q16-10 32 0t32 0t32 0t32 0`,outline,1.6)),
    lines('M305 60Q362 44 394 64L413 77Q440 103 400 120Q413 105 373 90Q348 79 305 60Z',outline,1.25,1,paint('top')),
    lines('M305 60C348 61 408 85 406 110Q408 93 373 84Z',outline,.85,1,paint('gold'))
  ].join('')

  const opener = () => {
    const shape = 'M-48-177H48Q79-177 79-144V-124Q79-98 54-84C33-72 24-54 24-24V159L30 177V185H-30V177L-24 159V-24Q-24-67-54-84Q-79-98-79-124V-144Q-79-177-48-177ZM-36-156H36A16 16 0 0 1 36-124H-36A16 16 0 0 1-36-156Z'
    return [
      shadow(320,210,65),
      ...[11,7,4,0].map(y=>`<g transform="translate(285 ${207+y}) matrix(.77 .5 -.86 .62 0 0)"><path d="${shape}" stroke="${y===11||!y?outline:'none'}" stroke-width="2" fill-rule="evenodd" fill="${paint(y?'metal':'top')}"/></g>`),
      '<g transform="translate(285 207) matrix(.77 .5 -.86 .62 0 0)">',
      lines('M-42-174H46Q75-174 75-143V-124Q75-99 52-87C29-74 20-54 20-24V159L26 177',outline,2.4,.95),
      lines('M-72-150Q-76-112-58-100C-28-81-18-65-18-24V157','#f5e1b5',1.4,.68),
      lines('M-36-160H36A20 20 0 0 1 36-120H-36A20 20 0 0 1-36-160Z',outline,1.3),
      lines('M-51-136Q-48-145-36-145H36Q49-144 51-136','#d2ad6f',1.2,.83),
      lines('M-24 159H24L30 177H-30Z',outline,1.4,1,paint('edge')),
      lines('M-30 177H30V185H-30Z',outline,1,1,paint('gold')),
      '</g>'
    ].join('')
  }
  const sealer = () => [
    shadow(349,230,54),
    ...[[123,303],[305,341],[425,277]].map(([x,y])=>`<g transform="translate(${x} ${y})">${lines('M0 0V13Q0 21 29 15V0Z',outline,1,1,paint('metal'))}</g>`),
    lines('M86 200L330 253V355L86 301Z',outline,1.5,1,paint('panel')),
    lines('M330 253L474 166V269L330 355Z',outline,1.5,1,paint('metal')),
    lines('M86 294L330 348L474 262',outline,1.3,.86),
    lines('M86 210L330 264L474 177',outline,1.2,.9),
    lines('M86 200L330 253L474 166L230 113Z',outline,1.7,1,paint('top')),
    lines('M107 197L325 244L454 167L235 120Z',outline,1,1,'#14130f'),
    lines('M131 194L320 235L428 170L239 129Z',outline,1,.7),
    ellipse(280,184,76,28,'#171510',outline,1.2),
    ellipse(280,180,76,28,paint('metal'),outline,1.1),
    ellipse(280,180,68,24,'#171510',outline,.85),
    ...Array.from({length:11},(_,i)=>lines(`M${365+i*8} ${262-i*4.8}v39`,'#0a0907',4)),
    ...Array.from({length:11},(_,i)=>lines(`M${367+i*8} ${262-i*4.8}v39`,outline,.85,.85)),
    '<g transform="matrix(1 .22 0 1 86 200)">',
    lines('M22 24h198v54H22Z',outline,1,1,'#151410'),
    lines('M33 35h66v30H33Z',outline,.8,1,'#090909'),
    ...[120,145,170].map(cx=>ellipse(cx,50,6,6,paint('top'),outline,1.1)),
    ellipse(197,50,12,12,paint('edge'),outline,1.2),
    ellipse(196,49,9,9,paint('top'),outline,1),
    lines('M196 49l3-7',outline,1.2),
    '</g>',
    lines('M90 192L94 156Q98 120 127 103L196 64Q222 48 260 56L409 89Q464 101 469 159L325 246Z',outline,1.5,1,paint('glass')),
    lines('M90 192L325 246V209Q321 158 275 148L146 120Q94 108 90 192Z',outline,1.1,1,paint('glass')),
    lines('M126 104Q143 99 170 105L298 133Q343 143 347 192V225M275 148L401 88M327 194L452 119',outline,1,.65),
    lines('M116 132Q123 104 172 82L207 66Q222 59 243 62Q219 61 177 94L137 123Z','#f4e3b2',.5,.32,'#f4e3b2'),
    lines('M265 139L363 79L380 83L280 143Z','#f9e3b1',.5,.2,'#f9e3b1'),
    lines('M86 194L330 247L474 160V166L330 253L86 200Z',outline,1.15,1,paint('edge')),
    lines('M167 204L174 197L250 214L245 224L167 208Z',outline,1,1,paint('metal'))
  ].join('')
  const draw = {vacuum,print,sealer,opener}[kind]
  if (!draw) throw new RangeError('Unknown illustration type')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 560 430" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs><rect width="560" height="430" fill="#060606"/>${draw()}</svg>`
}
