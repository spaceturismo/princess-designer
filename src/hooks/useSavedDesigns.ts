import { useState, useCallback, useEffect } from 'react'
import type { PrincessDesign } from '../types'

const STORAGE_KEY = 'princess-designer-saved'

function loadFromStorage(): PrincessDesign[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveToStorage(designs: PrincessDesign[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(designs))
}

export function useSavedDesigns() {
  const [savedDesigns, setSavedDesigns] = useState<PrincessDesign[]>(loadFromStorage)

  useEffect(() => {
    saveToStorage(savedDesigns)
  }, [savedDesigns])

  const saveDesign = useCallback((design: PrincessDesign) => {
    if (!design.name.trim()) return false
    setSavedDesigns(prev => {
      const existing = prev.findIndex(d => d.id === design.id)
      if (existing >= 0) {
        const next = [...prev]
        next[existing] = design
        return next
      }
      return [...prev, design]
    })
    return true
  }, [])

  const deleteDesign = useCallback((id: string) => {
    setSavedDesigns(prev => prev.filter(d => d.id !== id))
  }, [])

  return { savedDesigns, saveDesign, deleteDesign }
}
