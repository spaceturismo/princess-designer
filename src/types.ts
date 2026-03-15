export interface PrincessAttribute {
  id: string
  name: string
  category: 'face' | 'eyes' | 'nose' | 'mouth' | 'hair' | 'dress' | 'accessory' | 'jewelry'
  svgPath: string
  defaultColor: string
  defaultScale: number
  defaultOffsetY: number
}

export interface AppliedAttribute {
  templateId: string
  color: string
  scale: number
  offsetY: number
}

export interface PrincessDesign {
  id: string
  name: string
  skinColor: string
  attributes: Record<string, AppliedAttribute>
  createdAt: number
}

export type CategoryLabel = {
  key: PrincessAttribute['category']
  label: string
  icon: string
}
