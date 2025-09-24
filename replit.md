# Chrona - AI-Powered School Management System

## Overview

Chrona is a modern school management ERP system featuring an AI assistant called "Chroney." The platform provides comprehensive management capabilities for educational institutions, including attendance tracking, class management, timetables, exams, fee collection, and communication tools. Built as a full-stack web application with a focus on user experience and intelligent automation.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**September 24, 2025**: Project successfully imported and configured for Replit environment
- Fixed TypeScript module resolution and dependency issues
- Configured Vite dev server for Replit proxy (host 0.0.0.0:5000)
- Set up development workflow running Express + Vite integration
- Configured deployment settings for autoscale with npm build/start
- Project uses in-memory storage for development (PostgreSQL ready for production)
- All essential components functioning: frontend (React), backend (Express), API routes

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui design system for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the full stack
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Development Server**: Custom Vite integration for hot module replacement during development
- **Static Serving**: Express serves the built React application in production

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless configuration
- **Schema Management**: Centralized schema definitions in `shared/schema.ts` for type consistency
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Management**: PostgreSQL-based sessions using connect-pg-simple

### Authentication and Authorization
- **Session Storage**: PostgreSQL-backed sessions for persistent user authentication
- **User Management**: Basic user schema with username/password authentication
- **Security**: Prepared for GDPR compliance and secure data handling

### External Dependencies
- **Database Provider**: Neon PostgreSQL serverless database
- **UI Library**: Radix UI for accessible component primitives
- **Styling**: Tailwind CSS for utility-first styling
- **Query Management**: TanStack Query for API state management
- **Form Handling**: React Hook Form with Zod validation
- **Development Tools**: Replit-specific plugins for development environment integration
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation and formatting

### Design Patterns
- **Monorepo Structure**: Shared types and utilities between client and server
- **Component-Based Architecture**: Modular React components with clear separation of concerns
- **Type Safety**: End-to-end TypeScript with shared schema definitions
- **Progressive Enhancement**: Server-side rendering ready with client-side hydration
- **Mobile-First Design**: Responsive design patterns with mobile breakpoints
- **Theme System**: CSS custom properties for consistent theming and dark mode support

### Key Features Architecture
- **Landing Page**: Marketing-focused homepage with feature showcases and testimonials
- **AI Integration**: Chroney AI assistant positioned as core product differentiator
- **Modular Components**: Reusable UI components for features, testimonials, and CTAs
- **SEO Optimization**: Structured data and meta tags for search engine visibility
- **Performance**: Optimized builds with code splitting and lazy loading capabilities