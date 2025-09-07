# Overview

This is a gamified personal growth and productivity application called "AVIRIZZ OS" built with a full-stack React/Express architecture. The app transforms life activities like habits, academics, goals, books, and social media usage into an RPG-style experience with levels, XP progression, and visual feedback. Users can track multiple aspects of their personal development while earning experience points and leveling up in a game-like environment featuring 3D backgrounds and immersive audio.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with React 18 and TypeScript, using Vite as the build tool. The UI framework is based on Radix UI components with Tailwind CSS for styling, providing a modern dark theme aesthetic. The application features a 3D interactive background using React Three Fiber and Three.js for immersive visuals. State management is handled through Zustand stores for game data and audio management, with data persisting to localStorage for offline functionality.

## Backend Architecture  
The server uses Express.js with TypeScript running in ESM mode. Currently implements a minimal REST API structure with placeholder routes. The storage layer uses PostgreSQL with Drizzle ORM for data persistence, including user authentication and session management for cross-device synchronization. The backend is designed to be easily extendable for future CRUD operations on user data.

## Database Design
Database schema is defined using Drizzle ORM with PostgreSQL as the target database. Currently includes a basic users table with authentication fields (id, username, password). The schema is designed to accommodate future expansion for storing game progression data, habits, goals, and other user metrics.

## Component Architecture
The dashboard uses a tabbed interface organizing different life areas (Habits, Academics, Goals, Books, Social Media, Timetable). Each section is a self-contained component managing its own state and interactions. The XP system calculates levels using mathematical progression formulas, with visual feedback through progress bars and level-up notifications.

## Audio System
Implements a complete audio management system with background music, success sounds, and hit sounds for user feedback. Audio files are loaded asynchronously and managed through a dedicated Zustand store with mute/unmute capabilities.

## Game Logic
Core game mechanics include XP calculation based on quadratic progression (level^2 * 50), overall level calculation combining XP from all categories, and dynamic level titles ranging from "Noob Idiot" to "GOATED". The system tracks streaks, completion rates, and provides bonus XP for achieving goals.

# External Dependencies

## UI Framework
- **Radix UI**: Complete headless component library providing accessible primitives for all interactive elements
- **Tailwind CSS**: Utility-first CSS framework for rapid styling and responsive design
- **Lucide React**: Icon library providing consistent iconography throughout the application

## 3D Graphics & Animation
- **React Three Fiber**: React renderer for Three.js enabling declarative 3D scenes
- **@react-three/drei**: Helper library providing common Three.js components and utilities
- **@react-three/postprocessing**: Post-processing effects for enhanced visual quality
- **vite-plugin-glsl**: Vite plugin for importing and processing GLSL shaders

## State Management & Data
- **Zustand**: Lightweight state management for client-side application state
- **@tanstack/react-query**: Data fetching and caching library for server state management

## Database & ORM
- **Drizzle ORM**: Type-safe SQL ORM for PostgreSQL database operations
- **@neondatabase/serverless**: Serverless PostgreSQL driver optimized for edge deployments
- **Zod**: Schema validation library for runtime type checking

## Development Tools
- **Vite**: Fast build tool and development server with Hot Module Replacement
- **TypeScript**: Static type checking for improved developer experience
- **ESBuild**: Fast JavaScript bundler for production builds