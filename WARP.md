# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is Yasser Osama's modern 3D portfolio website showcasing his work as a Civil Engineering student and tech entrepreneur. The portfolio features immersive 3D animations, smooth scrolling, and interactive elements built with React and Three.js.

**Key Technologies:**
- React 19 with TypeScript
- Three.js & React Three Fiber for 3D graphics  
- GSAP with ScrollTrigger for animations
- Framer Motion for React component animations
- Lenis for smooth scrolling
- Vite for development and building

## Development Commands

### Common Commands
```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

### Development Server
- The dev server uses Vite and supports hot module replacement
- 3D scenes are rendered client-side, so development requires WebGL support
- Animations may perform differently in dev vs production due to optimization

## Architecture Overview

### Component Structure
The portfolio follows a sectioned single-page application pattern:

- **App.tsx**: Main component with loading state and section orchestration
- **Layout.tsx**: Provides navigation, smooth scrolling (Lenis), and GSAP setup
- **Loading.tsx**: 3D animated loading screen with progress bar
- **Sections**: Individual portfolio sections (Hero, About, Skills, etc.)

### Animation System
The project uses a sophisticated animation system:

1. **GSAP + ScrollTrigger**: For scroll-based animations and timeline controls
2. **Framer Motion**: For React component animations and interactions  
3. **Three.js/R3F**: For 3D scene animations and WebGL rendering
4. **Lenis**: For smooth scrolling experience

Key animation patterns:
- Scroll-triggered entrance animations using GSAP contexts
- 3D object rotation and floating effects with useFrame
- Staggered animations for lists and grids
- Hover states with spring physics via Framer Motion

### Styling System
Uses a custom CSS architecture:

- **Global CSS variables** in `src/styles/global.css` for design tokens
- **Styled JSX** within components for component-specific styles
- **Consistent spacing/color system** via CSS custom properties
- **Responsive design** with mobile-first approach

### 3D Graphics Architecture
Three.js scenes are organized as:
- **Canvas wrapper** components containing lighting and camera setup
- **Individual 3D objects** as separate components (SkillSphere, AnimatedText3D, etc.)
- **Animation loops** using React Three Fiber's useFrame hook
- **Interactive elements** with hover states and pointer events

## Important Development Notes

### 3D Performance Considerations
- All Three.js scenes are optimized for 60fps
- Use `args` prop efficiently for geometry to prevent recreation
- Implement proper cleanup in useEffect for GSAP contexts
- Consider device capabilities when adding complex 3D scenes

### Animation Best Practices
- Always create GSAP contexts for proper cleanup
- Use `viewport={{ once: true }}` for entrance animations
- Implement proper ScrollTrigger refresh on layout changes
- Test animations on lower-end devices

### State Management
- Loading state is handled at App level
- Section visibility and interactions are component-scoped
- No complex global state - portfolio sections are largely independent

### Component Patterns
- Each section follows: Header → Content → Animations → Styled JSX
- 3D components are separated from UI components
- Animation configurations are kept within component scope
- Responsive behavior is handled via CSS media queries and component logic

### Build Considerations
- TypeScript strict mode is enabled
- ESLint configuration includes React and TypeScript rules
- Assets should be optimized for web delivery
- 3D models and textures should be compressed appropriately

### Contact Information Integration
- Email: yassermuna01@gmail.com
- Phone: +251 973 415854  
- GitHub: yasa606
- Instagram: @yasa_muna

This portfolio showcases expertise in fintech, blockchain, AI/ML, and full-stack development, with particular focus on automated trading systems and crypto gaming platforms.