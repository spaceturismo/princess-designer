import { describe, it, expect } from 'vitest'
import { TEMPLATES, CATEGORIES, getTemplatesByCategory, getTemplateById, SKIN_COLORS } from '../data/templates'

describe('Templates data', () => {
  it('has templates for every category', () => {
    for (const cat of CATEGORIES) {
      const templates = getTemplatesByCategory(cat.key)
      expect(templates.length).toBeGreaterThan(0)
    }
  })

  it('every template has required fields', () => {
    for (const t of TEMPLATES) {
      expect(t.id).toBeTruthy()
      expect(t.name).toBeTruthy()
      expect(t.category).toBeTruthy()
      expect(t.svgPath).toBeTruthy()
      expect(t.defaultColor).toBeTruthy()
      expect(typeof t.defaultScale).toBe('number')
    }
  })

  it('template IDs are unique', () => {
    const ids = TEMPLATES.map(t => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('getTemplateById returns correct template', () => {
    const t = getTemplateById('hair-long')
    expect(t).toBeDefined()
    expect(t!.name).toBe('Long Flowing')
    expect(t!.category).toBe('hair')
  })

  it('getTemplateById returns undefined for nonexistent', () => {
    expect(getTemplateById('nonexistent')).toBeUndefined()
  })

  it('has skin color options', () => {
    expect(SKIN_COLORS.length).toBeGreaterThan(0)
    for (const color of SKIN_COLORS) {
      expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/)
    }
  })

  it('categories have labels and icons', () => {
    for (const cat of CATEGORIES) {
      expect(cat.key).toBeTruthy()
      expect(cat.label).toBeTruthy()
      expect(cat.icon).toBeTruthy()
    }
  })
})
