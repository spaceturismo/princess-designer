import type { PrincessAttribute } from '../types'
import { CATEGORIES, getTemplatesByCategory } from '../data/templates'

interface Props {
  selectedCategory: PrincessAttribute['category']
  onSelectCategory: (cat: PrincessAttribute['category']) => void
  activeTemplateId: string | undefined
  onSelectTemplate: (id: string) => void
  onRemoveAttribute: () => void
}

export function CategoryPanel({
  selectedCategory,
  onSelectCategory,
  activeTemplateId,
  onSelectTemplate,
  onRemoveAttribute,
}: Props) {
  const templates = getTemplatesByCategory(selectedCategory)

  return (
    <div className="category-panel" data-testid="category-panel">
      <div className="category-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            className={`category-tab ${selectedCategory === cat.key ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat.key)}
            data-testid={`tab-${cat.key}`}
          >
            <span className="tab-icon">{cat.icon}</span>
            <span className="tab-label">{cat.label}</span>
          </button>
        ))}
      </div>

      <div className="template-grid">
        {templates.map(t => (
          <button
            key={t.id}
            className={`template-btn ${activeTemplateId === t.id ? 'active' : ''}`}
            onClick={() => onSelectTemplate(t.id)}
            data-testid={`template-${t.id}`}
          >
            <svg viewBox="0 0 100 100" className="template-preview">
              <path
                d={t.svgPath}
                fill={t.defaultColor}
                stroke={t.category === 'mouth' && !t.svgPath.includes('Z') ? t.defaultColor : 'none'}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
            <span className="template-name">{t.name}</span>
          </button>
        ))}
        {activeTemplateId && (
          <button
            className="template-btn remove-btn"
            onClick={onRemoveAttribute}
            data-testid="remove-attribute"
          >
            <span className="remove-icon">✕</span>
            <span className="template-name">Remove</span>
          </button>
        )}
      </div>
    </div>
  )
}
