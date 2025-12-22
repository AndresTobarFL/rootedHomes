import { render } from '@testing-library/react'
import Header from '../components/layout/Header'
import Button from '../components/ui/Button'
import Section from '../components/ui/Section'

describe('Responsive Design Tests', () => {
  describe('Header Responsive Behavior', () => {
    it('should have desktop navigation with proper classes', () => {
      const { container } = render(<Header />)
      
      // Desktop navigation should be hidden on mobile
      const desktopNav = container.querySelector('nav[aria-label="Main navigation"]')
      expect(desktopNav).toHaveClass('hidden', 'md:flex')
    })

    it('should have mobile menu button with proper classes', () => {
      const { container } = render(<Header />)
      
      // Mobile button should be visible on mobile, hidden on desktop
      const mobileButton = container.querySelector('button[aria-controls="mobile-menu"]')
      expect(mobileButton).toHaveClass('md:hidden')
    })

    it('should have responsive logo sizing', () => {
      const { container } = render(<Header />)
      
      const logo = container.querySelector('img[alt="Rooted Homes Logo"]')
      expect(logo).toHaveClass('w-8', 'h-8', 'lg:w-10', 'lg:h-10')
    })

    it('should have responsive header height', () => {
      const { container } = render(<Header />)
      
      const headerContent = container.querySelector('.h-16')
      expect(headerContent).toHaveClass('h-16', 'lg:h-20')
    })
  })

  describe('Button Responsive Sizing', () => {
    it('should have proper minimum touch target sizes', () => {
      const { container } = render(<Button variant="primary" size="sm">Small Button</Button>)
      
      const button = container.querySelector('button')
      // Small button should still meet minimum touch target of 36px
      expect(button).toHaveClass('min-h-[36px]')
    })

    it('should have proper medium button sizing', () => {
      const { container } = render(<Button variant="primary" size="md">Medium Button</Button>)
      
      const button = container.querySelector('button')
      // Medium button should meet recommended touch target of 44px
      expect(button).toHaveClass('min-h-[44px]')
    })

    it('should have proper large button sizing', () => {
      const { container } = render(<Button variant="primary" size="lg">Large Button</Button>)
      
      const button = container.querySelector('button')
      // Large button should have comfortable touch target of 48px
      expect(button).toHaveClass('min-h-[48px]')
    })
  })

  describe('Section Responsive Padding', () => {
    it('should have responsive container padding', () => {
      const { container } = render(<Section>Test Content</Section>)
      
      const innerDiv = container.querySelector('div')
      expect(innerDiv).toHaveClass('px-4', 'sm:px-6', 'lg:px-8')
    })

    it('should have responsive vertical padding', () => {
      const { container } = render(<Section>Test Content</Section>)
      
      const section = container.querySelector('section')
      expect(section).toHaveClass('py-12', 'sm:py-16')
    })

    it('should have max-width constraint for readability', () => {
      const { container } = render(<Section>Test Content</Section>)
      
      const innerContainer = container.querySelector('.max-w-6xl')
      expect(innerContainer).toBeInTheDocument()
    })
  })

  describe('Typography Responsive Scaling', () => {
    it('should have responsive heading sizes', () => {
      const { container } = render(<Header />)
      
      const siteName = container.querySelector('.text-xl')
      expect(siteName).toHaveClass('text-xl', 'lg:text-2xl')
    })
  })

  describe('Layout Responsive Behavior', () => {
    it('should have responsive container padding', () => {
      const { container } = render(<Header />)
      
      const headerContainer = container.querySelector('.container')
      expect(headerContainer).toHaveClass('px-4', 'sm:px-6', 'lg:px-8')
    })

    it('should use flexbox for responsive layouts', () => {
      const { container } = render(<Header />)
      
      const flexContainer = container.querySelector('.flex')
      expect(flexContainer).toBeInTheDocument()
      expect(flexContainer).toHaveClass('items-center', 'justify-between')
    })
  })
})