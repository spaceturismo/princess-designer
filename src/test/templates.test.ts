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

  it('has at least 14 hairstyles including inclusive options', () => {
    const hairTemplates = getTemplatesByCategory('hair')
    expect(hairTemplates.length).toBeGreaterThanOrEqual(14)
  })

  it('includes inclusive hairstyle options', () => {
    expect(getTemplateById('hair-afro')).toBeDefined()
    expect(getTemplateById('hair-twists')).toBeDefined()
    expect(getTemplateById('hair-locs')).toBeDefined()
    expect(getTemplateById('hair-cornrows')).toBeDefined()
    expect(getTemplateById('hair-bantu')).toBeDefined()
    expect(getTemplateById('hair-hijab')).toBeDefined()
  })

  it('includes modern hairstyle options', () => {
    expect(getTemplateById('hair-pixie')).toBeDefined()
    expect(getTemplateById('hair-wavy')).toBeDefined()
    expect(getTemplateById('hair-ponytail')).toBeDefined()
    expect(getTemplateById('hair-spacebuns')).toBeDefined()
    expect(getTemplateById('hair-bob')).toBeDefined()
    expect(getTemplateById('hair-sidelocks')).toBeDefined()
  })

  it('has at least 10 crown/tiara/accessory options', () => {
    const accTemplates = getTemplatesByCategory('accessory')
    expect(accTemplates.length).toBeGreaterThanOrEqual(10)
  })

  it('includes variety of crowns and tiaras', () => {
    expect(getTemplateById('acc-crown')).toBeDefined()
    expect(getTemplateById('acc-crown-jeweled')).toBeDefined()
    expect(getTemplateById('acc-crown-royal')).toBeDefined()
    expect(getTemplateById('acc-crown-mini')).toBeDefined()
    expect(getTemplateById('acc-tiara')).toBeDefined()
    expect(getTemplateById('acc-tiara-crystal')).toBeDefined()
    expect(getTemplateById('acc-tiara-heart')).toBeDefined()
    expect(getTemplateById('acc-tiara-star')).toBeDefined()
    expect(getTemplateById('acc-headband')).toBeDefined()
  })

  it('has at least 12 jewelry options', () => {
    const jewelTemplates = getTemplatesByCategory('jewelry')
    expect(jewelTemplates.length).toBeGreaterThanOrEqual(12)
  })

  it('includes variety of jewelry types', () => {
    expect(getTemplateById('jewel-necklace')).toBeDefined()
    expect(getTemplateById('jewel-choker')).toBeDefined()
    expect(getTemplateById('jewel-tiered-necklace')).toBeDefined()
    expect(getTemplateById('jewel-stud-earrings')).toBeDefined()
    expect(getTemplateById('jewel-hoop-earrings')).toBeDefined()
    expect(getTemplateById('jewel-chandelier-earrings')).toBeDefined()
    expect(getTemplateById('jewel-heart-locket')).toBeDefined()
    expect(getTemplateById('jewel-diamond-necklace')).toBeDefined()
    expect(getTemplateById('jewel-anklet')).toBeDefined()
    expect(getTemplateById('jewel-charm-bracelet')).toBeDefined()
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
})
