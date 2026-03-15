import { useState } from 'react'
import type { PrincessAttribute } from './types'
import { usePrincessDesign } from './hooks/usePrincessDesign'
import { useSavedDesigns } from './hooks/useSavedDesigns'
import { PrincessCanvas } from './components/PrincessCanvas'
import { CategoryPanel } from './components/CategoryPanel'
import { CustomizePanel } from './components/CustomizePanel'
import { SavedGallery } from './components/SavedGallery'
import './App.css'

type View = 'design' | 'customize'

function App() {
  const {
    design,
    applyTemplate,
    updateAttribute,
    removeAttribute,
    setSkinColor,
    setName,
    resetDesign,
    loadDesign,
  } = usePrincessDesign()

  const { savedDesigns, saveDesign, deleteDesign } = useSavedDesigns()

  const [selectedCategory, setSelectedCategory] = useState<PrincessAttribute['category']>('face')
  const [view, setView] = useState<View>('design')
  const [showGallery, setShowGallery] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const currentAttribute = design.attributes[selectedCategory]

  const handleSelectTemplate = (templateId: string) => {
    applyTemplate(templateId)
    setView('customize')
  }

  const handleRemoveAttribute = () => {
    removeAttribute(selectedCategory)
    setView('design')
  }

  const handleSave = () => {
    if (!design.name.trim()) {
      setSaveMessage('Please name your princess first!')
      setTimeout(() => setSaveMessage(''), 2000)
      return
    }
    const success = saveDesign(design)
    if (success) {
      setSaveMessage('Saved!')
      setTimeout(() => setSaveMessage(''), 2000)
    }
  }

  const handleNew = () => {
    resetDesign()
    setView('design')
    setSelectedCategory('face')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Princess Designer</h1>
        <div className="header-actions">
          <button className="btn-icon" onClick={() => setShowGallery(true)} data-testid="open-gallery">
            👑 My Princesses
          </button>
        </div>
      </header>

      <div className="canvas-area">
        <PrincessCanvas design={design} size={280} />
      </div>

      <div className="name-bar">
        <input
          type="text"
          placeholder="Name your princess..."
          value={design.name}
          onChange={e => setName(e.target.value)}
          className="name-input"
          data-testid="name-input"
          maxLength={30}
        />
        <button className="btn-save" onClick={handleSave} data-testid="save-btn">
          Save
        </button>
        <button className="btn-new" onClick={handleNew} data-testid="new-btn">
          New
        </button>
      </div>

      {saveMessage && (
        <div className="save-message" data-testid="save-message">{saveMessage}</div>
      )}

      <div className="view-toggle">
        <button
          className={`toggle-btn ${view === 'design' ? 'active' : ''}`}
          onClick={() => setView('design')}
        >
          Choose Style
        </button>
        <button
          className={`toggle-btn ${view === 'customize' ? 'active' : ''}`}
          onClick={() => setView('customize')}
        >
          Customize
        </button>
      </div>

      {view === 'design' ? (
        <CategoryPanel
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          activeTemplateId={currentAttribute?.templateId}
          onSelectTemplate={handleSelectTemplate}
          onRemoveAttribute={handleRemoveAttribute}
        />
      ) : (
        <CustomizePanel
          attribute={currentAttribute}
          category={selectedCategory}
          skinColor={design.skinColor}
          onUpdateAttribute={updates => updateAttribute(selectedCategory, updates)}
          onSetSkinColor={setSkinColor}
        />
      )}

      {showGallery && (
        <SavedGallery
          designs={savedDesigns}
          onLoad={d => {
            loadDesign(d)
            setShowGallery(false)
          }}
          onDelete={deleteDesign}
          onClose={() => setShowGallery(false)}
        />
      )}
    </div>
  )
}

export default App
