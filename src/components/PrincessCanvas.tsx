import type { PrincessDesign } from '../types'
import { getTemplateById } from '../data/templates'

interface Props {
  design: PrincessDesign
  size?: number
}

const RENDER_ORDER: string[] = ['dress', 'face', 'hair', 'eyes', 'mouth', 'accessory', 'jewelry']

export function PrincessCanvas({ design, size = 300 }: Props) {
  const scale = size / 200

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="princess-canvas"
      data-testid="princess-canvas"
      style={{ width: size, height: size }}
    >
      <defs>
        <radialGradient id="bg-gradient" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fce4ec" />
          <stop offset="100%" stopColor="#f8bbd0" />
        </radialGradient>
      </defs>

      <rect width="100" height="100" rx="12" fill="url(#bg-gradient)" />

      {RENDER_ORDER.map(category => {
        const applied = design.attributes[category]
        if (!applied) return null
        const template = getTemplateById(applied.templateId)
        if (!template) return null

        const isBody = category === 'face'
        const fillColor = isBody ? design.skinColor : applied.color
        const isMouthLine = category === 'mouth' && !template.svgPath.includes('Z')

        return (
          <g
            key={category}
            transform={`translate(0, ${(applied.offsetY || 0) * scale}) scale(${applied.scale})`}
            style={{ transformOrigin: '50px 50px' }}
          >
            <path
              d={template.svgPath}
              fill={isMouthLine ? 'none' : fillColor}
              stroke={isMouthLine ? fillColor : (category === 'jewelry' ? '#00000022' : 'none')}
              strokeWidth={isMouthLine ? 1.5 : (category === 'jewelry' ? 0.3 : 0)}
              strokeLinecap="round"
            />
            {category === 'eyes' && (
              <>
                <circle cx="38" cy="59" r="2.5" fill="#111" opacity={0.9} />
                <circle cx="62" cy="59" r="2.5" fill="#111" opacity={0.9} />
                <circle cx="39" cy="57.5" r="1" fill="white" opacity={0.8} />
                <circle cx="63" cy="57.5" r="1" fill="white" opacity={0.8} />
              </>
            )}
          </g>
        )
      })}

      {Object.keys(design.attributes).length === 0 && (
        <text x="50" y="55" textAnchor="middle" fill="#c48" fontSize="5" fontFamily="sans-serif">
          Tap below to start!
        </text>
      )}
    </svg>
  )
}
