import { render } from '@testing-library/react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Button from '../components/ui/Button'

describe('Accessibility Tests', () => {
  describe('Header Component Accessibility', () => {
    it('should have proper semantic structure', () => {
      const { container } = render(<Header />)
      
      // Check for header landmark
      const header = container.querySelector('header[role="banner"]')
      expect(header).toBeInTheDocument()
      
      // Check for navigation landmark
      const nav = container.querySelector('nav[role="navigation"]')
      expect(nav).toBeInTheDocument()
      
      // Check for proper aria-labels
      const mainNav = container.querySelector('nav[aria-label="Main navigation"]')
      expect(mainNav).toBeInTheDocument()
    })

    it('should have accessible mobile menu', () => {
      const { container } = render(<Header />)
      
      // Check mobile menu button has proper attributes
      const mobileButton = container.querySelector('button[aria-controls="mobile-menu"]')
      expect(mobileButton).toBeInTheDocument()
      expect(mobileButton).toHaveAttribute('aria-expanded', 'false')
      expect(mobileButton).toHaveAttribute('aria-label')
    })

    it('should have accessible logo', () => {
      const { container } = render(<Header />)
      
      // Check logo has alt text
      const logo = container.querySelector('img[alt="Rooted Homes Logo"]')
      expect(logo).toBeInTheDocument()
    })
  })

  describe('Footer Component Accessibility', () => {
    it('should have proper semantic structure', () => {
      const { container } = render(<Footer />)
      
      // Check for footer landmark
      const footer = container.querySelector('footer[role="contentinfo"]')
      expect(footer).toBeInTheDocument()
    })
  })

  describe('Button Component Accessibility', () => {
    it('should have proper button attributes', () => {
      const { container } = render(<Button variant="primary" size="md">Test Button</Button>)
      
      const button = container.querySelector('button')
      expect(button).toBeInTheDocument()
      expect(button).toHaveAttribute('type', 'button')
      expect(button).toHaveAttribute('aria-label', 'Test Button')
    })

    it('should have proper link attributes when href provided', () => {
      const { container } = render(<Button variant="primary" size="md" href="/test">Link Button</Button>)
      
      const link = container.querySelector('a[role="button"]')
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute('href', '/test')
    })

    it('should handle disabled state properly', () => {
      const { container } = render(<Button variant="primary" size="md" disabled>Disabled Button</Button>)
      
      const button = container.querySelector('button')
      expect(button).toBeInTheDocument()
      expect(button).toHaveAttribute('disabled')
      expect(button).toHaveClass('disabled:opacity-50', 'disabled:cursor-not-allowed')
    })
  })

  describe('Focus Management', () => {
    it('should have visible focus indicators', () => {
      const { container } = render(<Button variant="primary" size="md">Focus Test</Button>)
      
      const button = container.querySelector('button')
      expect(button).toHaveClass('focus:outline-none', 'focus:ring-2', 'focus:ring-offset-2')
    })

    it('should have proper focus ring colors', () => {
      const { container } = render(<Header />)
      
      const navLinks = container.querySelectorAll('nav a')
      navLinks.forEach(link => {
        expect(link).toHaveClass('focus:ring-brand-green-500')
      })
    })
  })

  describe('Color Contrast', () => {
    it('should use high contrast colors for text', () => {
      const { container } = render(<Button variant="primary" size="md">High Contrast</Button>)
      
      const button = container.querySelector('button')
      // Primary button should have white text on dark background for high contrast
      expect(button).toHaveClass('text-white')
      expect(button).toHaveClass('bg-brand-green-600')
    })

    it('should use proper contrast for outline buttons', () => {
      const { container } = render(<Button variant="outline" size="md">Outline Button</Button>)
      
      const button = container.querySelector('button')
      // Outline button should have dark text on light background
      expect(button).toHaveClass('text-brand-green-600')
      expect(button).toHaveClass('bg-white')
    })
  })
})