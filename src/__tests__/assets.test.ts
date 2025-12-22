import fs from 'fs'
import path from 'path'

describe('Asset Loading Tests', () => {
  it('should have logo file in public directory', () => {
    const logoPath = path.join(process.cwd(), 'public', 'logo.png')
    expect(fs.existsSync(logoPath)).toBe(true)
    
    // Check file size is reasonable (not empty, not too large)
    const stats = fs.statSync(logoPath)
    expect(stats.size).toBeGreaterThan(0)
    expect(stats.size).toBeLessThan(1024 * 1024) // Less than 1MB
  })

  it('should have all required static assets', () => {
    const publicDir = path.join(process.cwd(), 'public')
    const requiredAssets = ['logo.png']
    
    requiredAssets.forEach(asset => {
      const assetPath = path.join(publicDir, asset)
      expect(fs.existsSync(assetPath)).toBe(true)
    })
  })

  it('should have optimized build output', () => {
    const buildDir = path.join(process.cwd(), '.next')
    expect(fs.existsSync(buildDir)).toBe(true)
    
    // Check that static directory exists (contains optimized assets)
    const staticDir = path.join(buildDir, 'static')
    expect(fs.existsSync(staticDir)).toBe(true)
  })

  it('should have proper Next.js configuration for Vercel deployment', () => {
    const nextConfigPath = path.join(process.cwd(), 'next.config.ts')
    expect(fs.existsSync(nextConfigPath)).toBe(true)
    
    // Check package.json has correct scripts
    const packageJsonPath = path.join(process.cwd(), 'package.json')
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    
    expect(packageJson.scripts).toHaveProperty('build')
    expect(packageJson.scripts).toHaveProperty('start')
    expect(packageJson.dependencies).toHaveProperty('next')
  })
})