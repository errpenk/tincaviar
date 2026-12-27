// All panels share a local frame: +Z is the outside, +Y points up the flap.
const halfTurn = Math.PI
const flat = halfTurn / 2
const clamp = t => Math.max(0, Math.min(1, t))
function ease(t) {
  const u = clamp(t)
  return u * u * (3 - 2 * u)
}

function handling(ctx) {
  ctx.strokeStyle = ctx.fillStyle = '#312118'
  ctx.lineWidth = 9
  ctx.lineCap = ctx.lineJoin = 'round'
  for (const x of [70, 145]) {
    ctx.beginPath()
    ctx.moveTo(x, 152)
    ctx.lineTo(x, 35)
    ctx.moveTo(x - 24, 59)
    ctx.lineTo(x, 35)
    ctx.lineTo(x + 24, 59)
    ctx.stroke()
  }
  ctx.fillRect(31, 175, 154, 10)
  ctx.beginPath()
  ctx.arc(336, 109, 77, halfTurn, 0)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(336, 24)
  ctx.lineTo(336, 161)
  ctx.arc(315, 161, 21, 0, halfTurn)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(509, 34)
  ctx.lineTo(619, 34)
  ctx.bezierCurveTo(614, 155, 514, 155, 509, 34)
  ctx.closePath()
  ctx.moveTo(564, 126)
  ctx.lineTo(564, 180)
  ctx.moveTo(521, 180)
  ctx.lineTo(607, 180)
  ctx.stroke()
}

export function carton(kit) {
  const {group, box, plane, paper, edge, inside, tape, print, foil, texture} = kit
  const body = group()
  const width = 5.02, depth = 4.46, board = .06
  const cut = texture((ctx, w, h) => {
    ctx.fillStyle = '#855f3e'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#d4af7d'
    ctx.lineWidth = 2
    ctx.beginPath()
    for (let x = 0; x <= w; x += 2) ctx.lineTo(x, h / 2 + 4 * Math.sin(x * Math.PI / 8))
    ctx.stroke()
  }, 1024, 16)
  box(body, inside, width - .1, .13, depth - .1, 0, .065, 0)

  function panel(side, yaw) {
    // The short flaps fold one thickness below the long flaps.
    const span = side ? depth - 2 * board - .008 : width
    const offset = ((side ? width : depth) - board) / 2
    const y = side ? 1.57 : 1.64
    const length = offset - .024
    const wall = group(body)
    wall.rotation.y = yaw
    box(wall, paper, span, y, board, 0, y / 2, offset, .009)
    box(wall, edge, span - .02, board * .9, board - .003, 0, y, offset, .021)
    const flap = group(wall, 0, y, offset)
    box(flap, paper, span - .024, length, board, 0, length / 2, 0, .007)
    plane(flap, inside, span - .04, length - .02, 0, length / 2, -board / 2 - .002, 0, halfTurn)
    plane(flap, cut, span - .045, .045, 0, length + .002, 0, -flat)
    return flap
  }
  const left = panel(true, -flat), right = panel(true, flat)
  const back = panel(false, halfTurn), front = panel(false, 0)
  const aspect = 341 / 900
  const frontLogo=plane(body, print, 2.67, 2.67 * aspect, 0, .82, depth / 2 + .003)
  const symbols=plane(body, texture(handling, 672, 216), 1.72, .553, width / 2 + .003, .68, 0, 0, flat)

  // Reveal the printed tape along its length, preserving the artwork's proportions.
  const band = .91, markWidth = 1.83
  const strip = box(body, tape, width, .008, band, 0, 1.674, 0, .003)
  const mark = plane(body, foil, markWidth, markWidth * aspect, 0, 1.68, 0, -flat)
  mark.geometry = mark.geometry.clone()
  const uv = mark.geometry.attributes.uv
  const ends = [-1, 1].map(s => box(body, tape, .008, .43, band, s * (width / 2 + .003), 0, 0, .003))

  function fold(t) {
    const bend = p => .31 - (flat + .31) * ease(p)
    left.rotation.x = bend(t / .37)
    right.rotation.x = bend((t - .05) / .38)
    back.rotation.x = bend((t - .4) / .36)
    front.rotation.x = bend((t - .46) / .36)
    const p = ease((t - .82) / .18)
    const slide = clamp((p - .07) / .86)
    strip.visible = slide > 0
    strip.scale.x = slide
    strip.position.x = width * (slide - 1) / 2
    const part = clamp(.5 + (slide - .5) * width / markWidth)
    mark.visible = part > 0
    if (mark.scale.x !== part) {
      mark.scale.x = part
      mark.position.x = markWidth * (part - 1) / 2
      for (let i = 0; i < uv.count; i++) {
        if (mark.geometry.attributes.position.getX(i) > 0) uv.setX(i, part)
      }
      uv.needsUpdate = true
    }
    for (let i = 0; i < 2; i++) {
      const end = ends[i]
      const amount = clamp((p - i * .93) / .07)
      end.visible = amount > 0
      end.scale.y = amount
      end.position.y = i ? 1.678 - .215 * amount : 1.248 + .215 * amount
    }
  }
  fold(0)
  function resize(ratio){
    body.scale.y=Math.max(1,ratio)
    frontLogo.scale.y=2.67*aspect/body.scale.y
    symbols.scale.y=.553/body.scale.y
  }
  return {group:body,fold,resize}
}
