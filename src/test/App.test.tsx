import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
})

describe('App', () => {
  it('renders the header', () => {
    render(<App />)
    expect(screen.getByText('Princess Designer')).toBeInTheDocument()
  })

  it('renders the princess canvas', () => {
    render(<App />)
    expect(screen.getByTestId('princess-canvas')).toBeInTheDocument()
  })

  it('renders all category tabs including nose', () => {
    render(<App />)
    expect(screen.getByTestId('tab-hair')).toBeInTheDocument()
    expect(screen.getByTestId('tab-face')).toBeInTheDocument()
    expect(screen.getByTestId('tab-eyes')).toBeInTheDocument()
    expect(screen.getByTestId('tab-nose')).toBeInTheDocument()
    expect(screen.getByTestId('tab-mouth')).toBeInTheDocument()
    expect(screen.getByTestId('tab-dress')).toBeInTheDocument()
    expect(screen.getByTestId('tab-accessory')).toBeInTheDocument()
    expect(screen.getByTestId('tab-jewelry')).toBeInTheDocument()
  })

  it('can switch between categories', async () => {
    render(<App />)
    const hairTab = screen.getByTestId('tab-hair')
    await userEvent.click(hairTab)
    expect(hairTab.className).toContain('active')
  })

  it('can switch to nose category and see templates', async () => {
    render(<App />)
    const noseTab = screen.getByTestId('tab-nose')
    await userEvent.click(noseTab)
    expect(noseTab.className).toContain('active')
    expect(screen.getByTestId('template-nose-small')).toBeInTheDocument()
    expect(screen.getByTestId('template-nose-pointed')).toBeInTheDocument()
    expect(screen.getByTestId('template-nose-round')).toBeInTheDocument()
  })

  it('can select a nose template', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('tab-nose'))
    await userEvent.click(screen.getByTestId('template-nose-small'))
    expect(screen.getByTestId('customize-panel')).toBeInTheDocument()
  })

  it('can select a template', async () => {
    render(<App />)
    const faceTemplate = screen.getByTestId('template-face-round')
    await userEvent.click(faceTemplate)
    expect(screen.getByTestId('customize-panel')).toBeInTheDocument()
  })

  it('can select a dress template', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('tab-dress'))
    expect(screen.getByTestId('template-dress-ballgown')).toBeInTheDocument()
    expect(screen.getByTestId('template-dress-fairy')).toBeInTheDocument()
    expect(screen.getByTestId('template-dress-empire')).toBeInTheDocument()
    expect(screen.getByTestId('template-dress-ruffle')).toBeInTheDocument()
    expect(screen.getByTestId('template-dress-winter')).toBeInTheDocument()
    expect(screen.getByTestId('template-dress-strapless')).toBeInTheDocument()
    await userEvent.click(screen.getByTestId('template-dress-ballgown'))
    expect(screen.getByTestId('customize-panel')).toBeInTheDocument()
  })

  it('canvas viewBox is tall enough to show dresses', () => {
    render(<App />)
    const canvas = screen.getByTestId('princess-canvas')
    expect(canvas.getAttribute('viewBox')).toBe('0 0 100 200')
  })

  it('can type a princess name', async () => {
    render(<App />)
    const input = screen.getByTestId('name-input')
    await userEvent.type(input, 'Princess Luna')
    expect(input).toHaveValue('Princess Luna')
  })

  it('shows error when saving without a name', async () => {
    render(<App />)
    const saveBtn = screen.getByTestId('save-btn')
    await userEvent.click(saveBtn)
    expect(screen.getByTestId('save-message')).toHaveTextContent('Please name your princess first!')
  })

  it('can save a named princess', async () => {
    render(<App />)
    const input = screen.getByTestId('name-input')
    await userEvent.type(input, 'Princess Star')
    const saveBtn = screen.getByTestId('save-btn')
    await userEvent.click(saveBtn)
    expect(screen.getByTestId('save-message')).toHaveTextContent('Saved!')
  })

  it('can open and close the gallery', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('open-gallery'))
    expect(screen.getByTestId('gallery-overlay')).toBeInTheDocument()
    await userEvent.click(screen.getByTestId('close-gallery'))
    expect(screen.queryByTestId('gallery-overlay')).not.toBeInTheDocument()
  })

  it('gallery shows empty message when no saved designs', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('open-gallery'))
    expect(screen.getByText(/No saved princesses yet/)).toBeInTheDocument()
  })

  it('can create a new princess with the New button', async () => {
    render(<App />)
    const input = screen.getByTestId('name-input')
    await userEvent.type(input, 'Princess Test')
    await userEvent.click(screen.getByTestId('new-btn'))
    expect(input).toHaveValue('')
  })

  it('can toggle between Choose Style and Customize views', async () => {
    render(<App />)
    expect(screen.getByTestId('category-panel')).toBeInTheDocument()

    await userEvent.click(screen.getByTestId('template-face-round'))
    expect(screen.getByTestId('customize-panel')).toBeInTheDocument()

    await userEvent.click(screen.getByText('Choose Style'))
    expect(screen.getByTestId('category-panel')).toBeInTheDocument()
  })

  it('can remove an applied attribute', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('template-face-round'))
    await userEvent.click(screen.getByText('Choose Style'))
    const removeBtn = screen.getByTestId('remove-attribute')
    await userEvent.click(removeBtn)
    const faceBtn = screen.getByTestId('template-face-round')
    expect(faceBtn.className).not.toContain('active')
  })

  it('customize panel shows scale and position sliders', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('template-face-round'))
    expect(screen.getByTestId('scale-slider')).toBeInTheDocument()
    expect(screen.getByTestId('offset-slider')).toBeInTheDocument()
  })

  it('can adjust the scale slider', async () => {
    render(<App />)
    await userEvent.click(screen.getByTestId('template-face-round'))
    const slider = screen.getByTestId('scale-slider')
    fireEvent.change(slider, { target: { value: '1.2' } })
    expect(slider).toHaveValue('1.2')
  })

  it('saved princess appears in gallery', async () => {
    render(<App />)
    await userEvent.type(screen.getByTestId('name-input'), 'Galaxy Princess')
    await userEvent.click(screen.getByTestId('save-btn'))
    await userEvent.click(screen.getByTestId('open-gallery'))
    expect(screen.getByText('Galaxy Princess')).toBeInTheDocument()
  })

  it('can delete a saved princess from gallery', async () => {
    render(<App />)
    await userEvent.type(screen.getByTestId('name-input'), 'Delete Me')
    await userEvent.click(screen.getByTestId('save-btn'))
    await userEvent.click(screen.getByTestId('open-gallery'))
    expect(screen.getByText('Delete Me')).toBeInTheDocument()
    await userEvent.click(screen.getByText('Delete'))
    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument()
  })
})
