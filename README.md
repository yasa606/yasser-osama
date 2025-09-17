# Yasser Osama - 3D Portfolio Website

A modern, visually striking 3D motion portfolio website showcasing Yasser Osama's work as a Civil Engineering student and tech entrepreneur. Built with React, Three.js, and advanced animations.

## 🚀 Features

- **3D Interactive Elements**: Immersive Three.js components with React Three Fiber
- **Smooth Animations**: GSAP and Framer Motion for premium motion design
- **Responsive Design**: Optimized for all devices and screen sizes
- **Modern Tech Stack**: Built with Vite, TypeScript, and cutting-edge libraries
- **Performance Optimized**: Fast loading with lazy loading and optimized assets

## 🛠️ Technologies Used

- React 19 with TypeScript
- Three.js & React Three Fiber for 3D graphics
- GSAP with ScrollTrigger for animations
- Framer Motion for React component animations
- Lenis for smooth scrolling
- Vite for fast development and building

## 🚀 Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 👨‍💻 Contact Information

**Yasser Osama**
- 📧 Email: yassermuna01@gmail.com
- 📱 Phone: +251 973 415854
- 🌐 GitHub: [yasa606](https://github.com/yasa606)
- 📸 Instagram: [@yasa_muna](https://instagram.com/yasa_muna)

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
