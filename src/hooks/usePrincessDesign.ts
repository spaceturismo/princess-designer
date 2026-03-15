import { useState, useCallback } from 'react'
import type { PrincessDesign, AppliedAttribute } from '../types'
import { getTemplateById, SKIN_COLORS } from '../data/templates'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function createBlankDesign(): PrincessDesign {
  return {
    id: generateId(),
    name: '',
    skinColor: SKIN_COLORS[0],
    attributes: {},
    createdAt: Date.now(),
  }
}

export function usePrincessDesign() {
  const [design, setDesign] = useState<PrincessDesign>(createBlankDesign)

  const applyTemplate = useCallback((templateId: string) => {
    const template = getTemplateById(templateId)
    if (!template) return

    setDesign(prev => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [template.category]: {
          templateId,
          color: template.defaultColor,
          scale: template.defaultScale,
          offsetY: template.defaultOffsetY,
        },
      },
    }))
  }, [])

  const updateAttribute = useCallback((category: string, updates: Partial<AppliedAttribute>) => {
    setDesign(prev => {
      const existing = prev.attributes[category]
      if (!existing) return prev
      return {
        ...prev,
        attributes: {
          ...prev.attributes,
          [category]: { ...existing, ...updates },
        },
      }
    })
  }, [])

  const removeAttribute = useCallback((category: string) => {
    setDesign(prev => {
      const next = { ...prev, attributes: { ...prev.attributes } }
      delete next.attributes[category]
      return next
    })
  }, [])

  const setSkinColor = useCallback((color: string) => {
    setDesign(prev => ({ ...prev, skinColor: color }))
  }, [])

  const setName = useCallback((name: string) => {
    setDesign(prev => ({ ...prev, name }))
  }, [])

  const resetDesign = useCallback(() => {
    setDesign(createBlankDesign())
  }, [])

  const loadDesign = useCallback((d: PrincessDesign) => {
    setDesign(d)
  }, [])

  return {
    design,
    applyTemplate,
    updateAttribute,
    removeAttribute,
    setSkinColor,
    setName,
    resetDesign,
    loadDesign,
  }
}
