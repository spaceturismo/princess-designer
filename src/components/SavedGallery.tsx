import type { PrincessDesign } from '../types'
import { PrincessCanvas } from './PrincessCanvas'

interface Props {
  designs: PrincessDesign[]
  onLoad: (design: PrincessDesign) => void
  onDelete: (id: string) => void
  onClose: () => void
}

export function SavedGallery({ designs, onLoad, onDelete, onClose }: Props) {
  return (
    <div className="gallery-overlay" data-testid="gallery-overlay">
      <div className="gallery-modal">
        <div className="gallery-header">
          <h2>My Princesses</h2>
          <button className="close-btn" onClick={onClose} data-testid="close-gallery">✕</button>
        </div>

        {designs.length === 0 ? (
          <p className="gallery-empty">No saved princesses yet! Create and save your first one.</p>
        ) : (
          <div className="gallery-grid">
            {designs.map(d => (
              <div key={d.id} className="gallery-card" data-testid={`saved-${d.id}`}>
                <PrincessCanvas design={d} size={120} />
                <p className="gallery-name">{d.name}</p>
                <div className="gallery-actions">
                  <button className="btn-small btn-load" onClick={() => onLoad(d)}>Edit</button>
                  <button className="btn-small btn-delete" onClick={() => onDelete(d.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
