# Ukrainian Choral Scores Platform

## Overview

This is a Ukrainian choral music platform called "UkrChoralScores" that provides access to choral sheet music, videos, and news related to Ukrainian choral music. The application allows users to browse scores by category (folk songs, composers, spiritual music), search for specific pieces, view performance videos, and read music-related news. It also includes a shop section for purchasing music collections and educational materials.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite for build tooling
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and responsive design
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Server**: Express.js with TypeScript running in development mode
- **API Pattern**: RESTful API with routes for scores, videos, and news
- **Data Storage**: In-memory storage with plans for PostgreSQL integration
- **Validation**: Zod schemas for request/response validation
- **Middleware**: Custom logging and error handling

### Data Storage Solutions
- **Current**: In-memory storage using Map data structures with seeded sample data
- **Planned**: PostgreSQL database with Drizzle ORM
- **Schema**: Well-defined TypeScript types for Score, Video, and News entities
- **Migration Support**: Drizzle Kit configured for database migrations

### Development Setup
- **Hot Reload**: Vite development server with HMR
- **TypeScript**: Strict type checking across frontend, backend, and shared modules
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Build Process**: Separate build steps for client (Vite) and server (esbuild)

### UI/UX Design Patterns
- **Component Architecture**: Reusable card components (ScoreCard, VideoCard) with consistent layouts
- **Navigation**: Responsive header with search functionality and dropdown menus
- **Layout**: Grid-based layouts with horizontal scrolling sections
- **Responsive Design**: Mobile-first approach with breakpoint-specific styling
- **Accessibility**: Proper ARIA labels and keyboard navigation support

## External Dependencies

### Database & ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **@neondatabase/serverless**: Serverless PostgreSQL connection (planned)
- **connect-pg-simple**: PostgreSQL session store for Express

### Frontend Libraries
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight client-side routing
- **date-fns**: Date manipulation and formatting
- **class-variance-authority**: Type-safe CSS class variants
- **clsx & tailwind-merge**: Utility for conditional CSS classes

### UI Component System
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives
- **embla-carousel-react**: Touch-friendly carousel/slider component
- **cmdk**: Command palette component for search functionality

### Development Tools
- **Vite**: Fast build tool with hot module replacement
- **@replit/vite-plugin-***: Replit-specific development plugins
- **tsx**: TypeScript execution engine for development
- **esbuild**: Fast JavaScript bundler for production builds

### Validation & Forms
- **zod**: Schema validation for TypeScript
- **@hookform/resolvers**: React Hook Form integration with Zod
- **drizzle-zod**: Auto-generated Zod schemas from Drizzle tables

### Styling & Icons
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Consistent icon library
- **autoprefixer**: CSS vendor prefix automation