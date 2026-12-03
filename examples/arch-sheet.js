import { Intersection } from '../index.js'
import { Point2D } from '../vendor/kld-affine/index.js'

function sheet(controls, barA, barB, marks) {
  const pts = controls.map((pair) => new Point2D(pair[0], pair[1]))
  const hit = Intersection.intersectBezier3Line(
    pts[0], pts[1], pts[2], pts[3],
    new Point2D(barA[0], barA[1]),
    new Point2D(barB[0], barB[1]),
  )
  const cut = hit.points.map((p) => p.x + ',' + p.y).join(' ')
  if (typeof Intersection.nearestBezier3 !== 'function') return cut + ' near missing'
  const drops = marks.map((pair) => {
    const near = Intersection.nearestBezier3(pts[0], pts[1], pts[2], pts[3], new Point2D(pair[0], pair[1]))
    return near.point.x + ',' + near.point.y + ',' + near.distance
  }).join(' ')
  return cut + ' ' + drops
}

const first = sheet(
  [[0, 0], [0, 80], [100, 80], [100, 0]],
  [0, 40],
  [100, 40],
  [[20, 20], [80, 20], [5, -8]],
)
const second = sheet(
  [[10, 10], [10, 60], [90, 70], [80, 5]],
  [10, 30],
  [90, 30],
  [[30, 15], [70, 15]],
)
console.log('first', first)
console.log('second', second)
if (first.includes('near missing') || second.includes('near missing')) console.log('near missing')
