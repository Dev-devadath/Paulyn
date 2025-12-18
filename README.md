# BUILD ON RAILS - Landing Page

A minimalist, professional landing page for the BUILD ON RAILS hackathon - an Agentic AI Hackathon conducted on a railway journey.

Built with **Vite** for fast development and optimized production builds.

## Features

- **Clean, Modern Design**: Ultra-minimalist aesthetic with sophisticated color palette
- **Vite-powered**: Fast HMR and optimized builds
- **Responsive Layout**: Fully mobile-responsive design
- **Color Palette**: Sophisticated dark blues with warm accent (#0b1a28, #102e47, #273b5c, #4572ab, #daa985)
- **Typography**: Oswald for headings, Inter for body text
- **Smooth Interactions**: Fast and intuitive accordion functionality
- **Accessible**: Proper ARIA attributes for screen readers

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build

Build for production:

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
├── index.html          # Entry HTML file
├── vite.config.js      # Vite configuration
├── package.json        # Dependencies and scripts
└── src/
    ├── main.js         # Main application entry
    ├── accordion.js    # Accordion functionality
    └── styles/
        └── main.css    # All styles
```

## Design Philosophy

The design emphasizes:
- **Whitespace**: Generous spacing for clarity
- **Typography Hierarchy**: Clear distinction between headings and body text
- **Solid Colors**: No gradients, using the provided color palette
- **Minimalism**: Clean layout without visual clutter
- **Professional**: Builder-focused, startup-grade aesthetics

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge) with ES6+ support.
