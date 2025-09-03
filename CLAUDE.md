# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal blog built as a single-page application (SPA) using Vite and vanilla JavaScript. The blog documents a dual journey of breast cancer treatment and learning to code, with content about coding experiences, health updates, and tool reviews (particularly Claude Code).

## Development Commands

- **Start development server**: `npm run dev` (serves at http://localhost:5173)
- **Build for production**: `npm run build` (outputs to `dist/`)
- **Preview production build**: `npm run preview`

## Architecture & Structure

### Core Architecture
- **Vanilla JavaScript SPA**: No frameworks, uses pure JavaScript for DOM manipulation and state management
- **Client-side routing**: Implemented via JavaScript functions (`showHome()`, `showPosts()`, `showAbout()`, `showPost()`)
- **Data management**: Static data stored in `blogPosts` array in `src/main.js`
- **Rendering**: Template literal-based rendering with functions like `renderHeader()`, `renderPostCard()`, etc.

### Key Files
- `src/main.js`: Main application logic, data, routing, and rendering functions
- `src/style.css`: Complete styling with CSS custom properties and responsive design
- `src/counter.js`: Unused Vite boilerplate (can be removed)
- `index.html`: Entry point with app div and module script loading

### State Management
- Global variables: `currentView`, `currentPost`
- View states: 'home', 'posts', 'about', 'post'
- Navigation handled by globally exposed functions on window object

### Data Structure
Blog posts are stored as objects with properties:
- `id`: Unique identifier
- `title`: Post title
- `excerpt`: Brief description
- `date`: Publication date (YYYY-MM-DD format)
- `tags`: Array of tag strings
- `content`: Full HTML content as template literal

### Styling Approach
- CSS custom properties for theming (yuv.ai inspired color palette)
- Responsive design with mobile-first breakpoints
- Modern CSS features: Grid, Flexbox, gradients, backdrop-filter
- Component-based class naming (`.post-card`, `.blog-header`, etc.)

## Build System

Uses Vite with default configuration:
- ES modules
- Hot module replacement in development
- Automatic bundling and optimization for production
- No additional build tools or preprocessors configured