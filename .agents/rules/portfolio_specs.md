# Portfolio Project Workspace Rules & Conventions

This project is a Minimalist Developer Portfolio built with Vite + React + TypeScript + Tailwind CSS.

## Key Rules & Guidelines
1. **Code Simplicity**: Keep components short, modular, clean, and well-commented. Avoid over-engineering.
2. **Centralized Data**: All user content (bio, experiences, projects, skills, social links) MUST reside in `src/data/portfolioData.ts`.
3. **Type Safety**: Interfaces are defined in `src/types/portfolio.ts`. Ensure all components adhere to these types.
4. **Host Agnostic**: Keep static compilation target (`dist/`) independent of any host provider. The `vite.config.ts` must maintain `base: '/'`.
5. **Theme Support**: Minimalist Clean design supporting Dark and Light mode via `ThemeContext.tsx`.
