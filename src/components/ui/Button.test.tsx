import { render, screen } from '@testing-library/react'
import Button from './Button'

describe('Button Component', () => {
  it('renders button with correct text', () => {
    render(<Button variant="primary" size="md">Test Button</Button>)
    expect(screen.getByRole('button', { name: 'Test Button' })).toBeInTheDocument()
  })

  it('applies correct variant classes', () => {
    render(<Button variant="primary" size="md">Primary Button</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-brand-green-600')
  })

  it('renders as link when href is provided', () => {
    render(<Button variant="primary" size="md" href="/test">Link Button</Button>)
    expect(screen.getByRole('button', { name: 'Link Button' })).toBeInTheDocument()
  })
})