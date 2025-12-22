import { render, screen } from '@testing-library/react'
import Header from './Header'

describe('Header Component', () => {
  it('renders logo and navigation structure', () => {
    const { container } = render(<Header />)
    
    // Check for logo
    expect(screen.getByAltText('Rooted Homes Logo')).toBeInTheDocument()
    
    // Check for navigation structure
    const nav = container.querySelector('nav[aria-label="Main navigation"]')
    expect(nav).toBeInTheDocument()
    
    // Check that all required links exist
    expect(container.querySelector('a[href="/"]')).toBeInTheDocument()
    expect(container.querySelector('a[href="/about"]')).toBeInTheDocument()
    expect(container.querySelector('a[href="/get-involved"]')).toBeInTheDocument()
    expect(container.querySelector('a[href="/contact"]')).toBeInTheDocument()
  })

  it('has correct navigation structure', () => {
    const { container } = render(<Header />)
    
    // Check that navigation exists
    const nav = container.querySelector('nav[aria-label="Main navigation"]')
    expect(nav).toBeInTheDocument()
    
    // Check that mobile menu button exists
    const mobileButton = screen.getByLabelText('Open mobile menu')
    expect(mobileButton).toBeInTheDocument()
  })
})