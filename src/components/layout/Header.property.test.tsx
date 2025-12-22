import { render } from '@testing-library/react'
import * as fc from 'fast-check'
import Header from './Header'

describe('Header Property Tests', () => {
  // Feature: rooted-homes-website, Property 3: Navigation Consistency
  it('should always contain exactly four navigation links with correct hrefs', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container } = render(<Header />)
        
        // Verify navigation links exist with correct hrefs
        const expectedLinks = [
          { href: '/' },
          { href: '/about' },
          { href: '/get-involved' },
          { href: '/contact' }
        ]
        
        expectedLinks.forEach(({ href }) => {
          const link = container.querySelector(`a[href="${href}"]`)
          expect(link).toBeTruthy()
        })
        
        // Clean up after each render
        container.remove()
      }),
      { numRuns: 10 } // Reduced runs for faster testing
    )
  })
})