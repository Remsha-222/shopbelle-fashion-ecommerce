import { useEffect, useRef, useState } from 'react'
import { shade } from '../../utils/color'
import styles from './OutfitAssembly.module.css'

const BLOUSE = '#E8D9BE'
const SKIRT = '#A47864'
const BAG = '#7A4A35'
const BRASS = '#C9A86A'

/**
 * The hero "atelier" moment: an outfit assembles itself piece by piece in 3D.
 * 1. the blouse drops into place, 2. each sleeve swings on and attaches,
 * 3. the collar and buttons snap on, 4. the skirt rises from below,
 * 5. the waistband fastens, 6. the bag swings in and settles.
 */
const pieces = [
  {
    id: 'blouse',
    anim: 'drop',
    delay: 0.35,
    shapes: [
      { d: 'M160 70 Q200 100 240 70 L262 88 L258 282 Q200 294 142 282 L138 88 Z', color: BLOUSE },
    ],
  },
  {
    id: 'sleeve-left',
    anim: 'swingLeft',
    delay: 1.0,
    origin: '36% 13%',
    shapes: [{ d: 'M160 70 L138 88 Q98 108 92 172 Q112 192 136 182 L146 132 Z', color: BLOUSE }],
  },
  {
    id: 'sleeve-right',
    anim: 'swingRight',
    delay: 1.25,
    origin: '64% 13%',
    shapes: [{ d: 'M240 70 L262 88 Q302 108 308 172 Q288 192 264 182 L254 132 Z', color: BLOUSE }],
  },
  {
    id: 'collar',
    anim: 'snap',
    delay: 1.7,
    shapes: [
      { d: 'M160 70 Q200 100 240 70 Q226 90 200 98 Q174 90 160 70 Z', color: shade(BLOUSE, -0.15) },
      { circle: [200, 128, 4], color: BRASS },
      { circle: [200, 168, 4], color: BRASS },
      { circle: [200, 208, 4], color: BRASS },
      { circle: [200, 248, 4], color: BRASS },
    ],
  },
  {
    id: 'skirt',
    anim: 'rise',
    delay: 2.05,
    origin: '50% 48%',
    shapes: [
      { d: 'M144 286 L256 286 L306 566 Q200 586 94 566 Z', color: SKIRT },
      { d: 'M166 288 L178 288 L140 574 L124 572 Z', color: shade(SKIRT, -0.14), flat: true },
      { d: 'M194 288 L206 288 L208 580 L192 580 Z', color: shade(SKIRT, -0.14), flat: true },
      { d: 'M222 288 L234 288 L276 572 L260 574 Z', color: shade(SKIRT, -0.14), flat: true },
    ],
  },
  {
    id: 'waistband',
    anim: 'fasten',
    delay: 2.6,
    shapes: [{ d: 'M144 262 L256 262 L258 292 L142 292 Z', color: shade(SKIRT, -0.2) }],
  },
  {
    id: 'bag',
    anim: 'swingBag',
    delay: 3.0,
    origin: '78.5% 48%',
    shapes: [
      { d: 'M298 334 Q298 290 314 290 Q330 290 330 334 L324 334 Q324 298 314 298 Q304 298 304 334 Z', color: shade(BAG, -0.2) },
      { d: 'M282 332 L346 332 L354 404 Q314 412 274 404 Z', color: BAG },
      { d: 'M282 332 L346 332 L343 362 Q314 372 285 362 Z', color: shade(BAG, -0.18) },
      { d: 'M308 360 h12 v10 h-12 Z', color: BRASS, flat: true },
    ],
  },
]

const tags = [
  { id: 'tag-blouse', label: 'The blouse', note: 'Inès poplin', x: '4%', y: '22%', delay: 1.9, side: 'left' },
  { id: 'tag-skirt', label: 'The skirt', note: 'Celeste pleats', x: '2%', y: '66%', delay: 2.8, side: 'left' },
  { id: 'tag-bag', label: 'The bag', note: 'Arden top handle', x: '74%', y: '44%', delay: 3.6, side: 'right' },
]

const swatches = [
  { color: '#8E9A7E', x: '84%', y: '14%', z: 120, size: 58 },
  { color: '#D9C38A', x: '10%', y: '86%', z: 80, size: 44 },
  { color: '#6B4E57', x: '88%', y: '78%', z: 160, size: 36 },
  { color: '#B5654A', x: '14%', y: '8%', z: 60, size: 30 },
]

function Piece({ piece }) {
  return (
    <svg
      className={`${styles.piece} ${styles[piece.anim]}`}
      style={{ animationDelay: `${piece.delay}s`, transformOrigin: piece.origin }}
      viewBox="0 0 400 600"
      aria-hidden="true"
    >
      {piece.shapes.map((shape, i) =>
        shape.circle ? (
          <circle key={i} cx={shape.circle[0]} cy={shape.circle[1]} r={shape.circle[2]} fill={shape.color} />
        ) : (
          <path
            key={i}
            d={shape.d}
            fill={shape.color}
            stroke={shape.flat ? 'none' : shade(shape.color, -0.3)}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        ),
      )}
    </svg>
  )
}

export default function OutfitAssembly() {
  const [run, setRun] = useState(0)
  const stageRef = useRef(null)

  // Gentle 3D parallax that follows the pointer.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5
        const y = event.clientY / window.innerHeight - 0.5
        stage.style.setProperty('--px', x.toFixed(3))
        stage.style.setProperty('--py', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className={styles.wrap}>
      <div
        ref={stageRef}
        key={run}
        className={styles.stage}
        role="img"
        aria-label="An outfit assembling itself: a blouse, its sleeves, a pleated skirt and a leather bag"
      >
        <span className={styles.arch} aria-hidden="true" />
        <span className={styles.ring} aria-hidden="true" />

        {swatches.map((s, i) => (
          <span
            key={i}
            className={styles.swatch}
            style={{ left: s.x, top: s.y, width: s.size, height: s.size, background: s.color, '--z': `${s.z}px`, '--sd': `${0.2 + i * 0.15}s` }}
            aria-hidden="true"
          />
        ))}

        <div className={styles.figure}>
          {pieces.map((piece) => (
            <Piece key={piece.id} piece={piece} />
          ))}
        </div>

        <span className={styles.shadow} aria-hidden="true" />

        {tags.map((tag, i) => (
          <span
            key={tag.id}
            className={`${styles.tag} ${styles[tag.side]}`}
            style={{ left: tag.x, top: tag.y, animationDelay: `${tag.delay}s` }}
            aria-hidden="true"
          >
            <small>0{i + 1}</small>
            <strong>{tag.label}</strong>
            <em>{tag.note}</em>
          </span>
        ))}
      </div>

      <button type="button" className={styles.replay} onClick={() => setRun((n) => n + 1)}>
        <span aria-hidden="true">↻</span> Replay the fitting
      </button>
    </div>
  )
}
