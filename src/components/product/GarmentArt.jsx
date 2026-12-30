import { useId } from 'react'
import { defaultOrigins, garments } from '../../data/garments'
import { useInView } from '../../hooks/useInView'
import { shade } from '../../utils/color'
import styles from './GarmentArt.module.css'

const BRASS = '#c9a86a'

function paint(kind, color, sheenId) {
  const outline = shade(color, -0.32)
  switch (kind) {
    case 'shade':
      return { fill: shade(color, -0.14), stroke: 'none' }
    case 'deep':
      return { fill: shade(color, -0.22), stroke: outline, strokeWidth: 1 }
    case 'stitch':
      return { fill: 'none', stroke: shade(color, -0.4), strokeWidth: 1.4, strokeDasharray: '4 4' }
    case 'line':
      return { fill: 'none', stroke: shade(color, -0.3), strokeWidth: 1.6, strokeLinecap: 'round' }
    case 'accent':
      return { fill: BRASS, stroke: shade(BRASS, -0.3), strokeWidth: 1 }
    case 'sheen':
      return { fill: `url(#${sheenId})`, stroke: 'none' }
    default:
      return { fill: color, stroke: outline, strokeWidth: 1.4, strokeLinejoin: 'round' }
  }
}

function Shape({ shape, color, sheenId }) {
  const props = paint(shape.kind, color, sheenId)
  if (shape.circle) {
    const [cx, cy, r] = shape.circle
    return <circle cx={cx} cy={cy} r={r} {...props} />
  }
  return (
    <>
      <path d={shape.d} {...props} />
      {shape.kind === 'fill' && <path d={shape.d} {...paint('sheen', color, sheenId)} />}
    </>
  )
}

/**
 * Original product illustration. Each garment is drawn as separate 3D layers
 * that assemble in sequence (body drops in, sleeves swing on, the skirt rises
 * from below, details snap on last) the first time the image scrolls into view.
 */
export default function GarmentArt({
  garment = 'top',
  color = '#a47864',
  backdrop = '#d8c3b0',
  view = 'front',
  animate = true,
  speed = 'normal',
  label,
  className = '',
}) {
  const uid = useId().replace(/:/g, '')
  const [ref, inView] = useInView({ threshold: 0.25 })
  const layers = garments[garment] ?? garments.top
  const assembled = !animate || inView

  return (
    <div
      ref={ref}
      className={`${styles.art} ${assembled ? styles.assembled : ''} ${className}`}
      data-view={view}
      data-speed={speed}
      role="img"
      aria-label={label ?? `${garment} illustration`}
      style={{ '--backdrop': backdrop, '--garment': color }}
    >
      <span className={styles.arch} aria-hidden="true" />
      <span className={styles.floor} aria-hidden="true" />
      <div className={styles.stage} aria-hidden="true">
        {layers.map((layer, index) => (
          <svg
            key={`${garment}-${index}`}
            className={styles.layer}
            data-role={layer.role}
            viewBox="0 0 400 500"
            style={{ '--i': index, transformOrigin: layer.origin ?? defaultOrigins[layer.role] }}
            focusable="false"
          >
            <defs>
              <linearGradient id={`${uid}-sheen-${index}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
                <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
                <stop offset="1" stopColor="#000" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            {layer.paths.map((shape, i) => (
              <Shape key={i} shape={shape} color={color} sheenId={`${uid}-sheen-${index}`} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  )
}
