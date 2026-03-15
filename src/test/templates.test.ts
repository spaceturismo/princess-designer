import { describe, it, expect } from 'vitest'
import { TEMPLATES, CATEGORIES, getTemplatesByCategory, getTemplateById, SKIN_COLORS } from '../data/templates'

describe('Templates data', () => {
  it('has templates for every category', () => {
    for (const cat of CATEGORIES) {
      const templates = getTemplatesByCategory(cat.key)
      expect(templates.length).toBeGreaterThan(0)
    }
  })

  it('has nose category with templates', () => {
    const noseTemplates = getTemplatesByCategory('nose')
    expect(noseTemplates.length).toBeGreaterThanOrEqual(4)
    expect(noseTemplates.every(t => t.category === 'nose')).toBe(true)
  })

  it('has at least 8 dress templates', () => {
    const dressTemplates = getTemplatesByCategory('dress')
    expect(dressTemplates.length).toBeGreaterThanOrEqual(8)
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

  it('includes nose in categories list', () => {
    const noseCat = CATEGORIES.find(c => c.key === 'nose')
    expect(noseCat).toBeDefined()
    expect(noseCat!.label).toBe('Nose')
  })

  it('nose templates include freckles option', () => {
    const freckles = getTemplateById('nose-freckles')
    expect(freckles).toBeDefined()
    expect(freckles!.category).toBe('nose')
  })

  it('dress templates include new styles', () => {
    expect(getTemplateById('dress-fairy')).toBeDefined()
    expect(getTemplateById('dress-empire')).toBeDefined()
    expect(getTemplateById('dress-ruffle')).toBeDefined()
    expect(getTemplateById('dress-winter')).toBeDefined()
    expect(getTemplateById('dress-strapless')).toBeDefined()
  })
})
