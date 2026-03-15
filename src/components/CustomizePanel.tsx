import type { AppliedAttribute, PrincessAttribute } from '../types'
import { SKIN_COLORS } from '../data/templates'

const PALETTE = [
  '#FF69B4', '#FF1493', '#FF6B81', '#E75480', '#C71585',
  '#FFD700', '#FFA500', '#FF8C00', '#DAA520', '#F0E68C',
  '#FF0000', '#DC143C', '#B22222', '#FF4500', '#FF6347',
  '#9370DB', '#8A2BE2', '#6A0DAD', '#DDA0DD', '#E6E6FA',
  '#4169E1', '#1E90FF', '#00BFFF', '#87CEEB', '#ADD8E6',
  '#20B2AA', '#2E8B57', '#3CB371', '#90EE90', '#00FA9A',
  '#8B4513', '#A0522D', '#D2691E', '#CD853F', '#F5DEB3',
  '#1a1a1a', '#4a4a4a', '#808080', '#C0C0C0', '#FFFAF0',
]

interface Props {
  attribute: AppliedAttribute | undefined
  category: PrincessAttribute['category']
  skinColor: string
  onUpdateAttribute: (updates: Partial<AppliedAttribute>) => void
  onSetSkinColor: (color: string) => void
}

export function CustomizePanel({
  attribute,
  category,
  skinColor,
  onUpdateAttribute,
  onSetSkinColor,
}: Props) {
  const showSkinColors = category === 'face'

  return (
    <div className="customize-panel" data-testid="customize-panel">
      {showSkinColors && (
        <div className="customize-section">
          <label className="section-label">Skin Tone</label>
          <div className="color-grid">
            {SKIN_COLORS.map(c => (
              <button
                key={c}
                className={`color-swatch ${skinColor === c ? 'active' : ''}`}
                style={{ backgroundColor: c }}
                onClick={() => onSetSkinColor(c)}
                data-testid={`skin-${c}`}
                aria-label={`Skin color ${c}`}
              />
            ))}
          </div>
        </div>
      )}

      {attribute && (
        <>
          <div className="customize-section">
            <label className="section-label">Color</label>
            <div className="color-grid">
              {PALETTE.map(c => (
                <button
                  key={c}
                  className={`color-swatch ${attribute.color === c ? 'active' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => onUpdateAttribute({ color: c })}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </div>

          <div className="customize-section">
            <label className="section-label">
              Size: {Math.round(attribute.scale * 100)}%
            </label>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={attribute.scale}
              onChange={e => onUpdateAttribute({ scale: parseFloat(e.target.value) })}
              className="slider"
              data-testid="scale-slider"
            />
          </div>

          <div className="customize-section">
            <label className="section-label">
              Position: {attribute.offsetY > 0 ? '+' : ''}{attribute.offsetY}
            </label>
            <input
              type="range"
              min="-10"
              max="10"
              step="1"
              value={attribute.offsetY}
              onChange={e => onUpdateAttribute({ offsetY: parseInt(e.target.value) })}
              className="slider"
              data-testid="offset-slider"
            />
          </div>
        </>
      )}

      {!attribute && !showSkinColors && (
        <p className="customize-hint">Select a {category} style above to customize it!</p>
      )}
    </div>
  )
}
