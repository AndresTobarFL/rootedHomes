# Rooted Homes Website - Theme Configuration

## Overview
This document outlines the custom Tailwind CSS theme configuration for the Rooted Homes website.

## Brand Colors

### Green Palette
- `bg-brand-green-50` - #f0f9f0 (Lightest green)
- `bg-brand-green-100` - #dcf2dc
- `bg-brand-green-500` - #355e3b (Primary green)
- `bg-brand-green-600` - #2d4f32
- `bg-brand-green-700` - #254029
- `bg-brand-green-900` - #1a2d1e (Darkest green)

### Brown Palette
- `bg-brand-brown-50` - #faf8f5 (Lightest brown)
- `bg-brand-brown-100` - #f0ebe3
- `bg-brand-brown-500` - #6b4b3e (Primary brown)
- `bg-brand-brown-600` - #5a3f34
- `bg-brand-brown-700` - #4a342a
- `bg-brand-brown-900` - #2d1f1a (Darkest brown)

### Special Colors
- `bg-brand-light` - #f9f4ea (Off-white background)
- `bg-brand-dark` - #2b2b2b (Neutral gray text)

## Typography

### Font Families
- `font-sans` - Inter (body text, UI elements)
- `font-serif` - Crimson Text (headings, emphasis)

### Font Sizes
- `text-xs` - 0.75rem
- `text-sm` - 0.875rem
- `text-base` - 1rem
- `text-lg` - 1.125rem
- `text-xl` - 1.25rem
- `text-2xl` - 1.5rem
- `text-3xl` - 1.875rem
- `text-4xl` - 2.25rem
- `text-5xl` - 3rem
- `text-6xl` - 3.75rem

## Usage Examples

### Buttons
```jsx
// Primary button
<button className="px-6 py-3 bg-brand-green-600 text-white rounded-lg hover:bg-brand-green-700 transition-colors">
  Primary Action
</button>

// Secondary button
<button className="px-6 py-3 bg-brand-brown-500 text-white rounded-lg hover:bg-brand-brown-600 transition-colors">
  Secondary Action
</button>

// Outline button
<button className="px-6 py-3 border-2 border-brand-green-600 text-brand-green-600 rounded-lg hover:bg-brand-green-50 transition-colors">
  Outline Action
</button>
```

### Typography
```jsx
// Main heading
<h1 className="text-4xl font-serif font-semibold text-brand-dark">
  Main Heading
</h1>

// Section heading
<h2 className="text-2xl font-serif font-semibold text-brand-dark">
  Section Heading
</h2>

// Body text
<p className="text-base font-sans text-brand-dark/80 leading-relaxed">
  Body text content
</p>
```

### Layout
```jsx
// Page container
<div className="min-h-screen bg-brand-light">
  <main className="container mx-auto px-4 py-16">
    {/* Content */}
  </main>
</div>
```

## Responsive Breakpoints
- `xs:` - 475px and up
- `sm:` - 640px and up (default)
- `md:` - 768px and up (default)
- `lg:` - 1024px and up (default)
- `xl:` - 1280px and up (default)
- `2xl:` - 1536px and up (default)

## Accessibility
- All color combinations meet WCAG 2.1 AA contrast requirements
- Focus styles are defined with `outline: 2px solid var(--color-brand-green-500)`
- Semantic HTML structure is enforced through base styles