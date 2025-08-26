# Overview

This is a full-stack authentication application built with React, Express, and TypeScript. The project provides user registration, login, and profile management functionality with a modern UI built using shadcn/ui components and Tailwind CSS. The application follows a monorepo structure with shared type definitions and uses Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with protected routes
- **State Management**: Zustand with persistence for authentication state
- **Data Fetching**: TanStack Query (React Query) for server state management
- **HTTP Client**: Axios with interceptors for token management and error handling
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Definition**: Shared Zod schemas for validation between client and server
- **Development**: Hot reloading with Vite in development mode
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development

## Authentication System
- **Token-based Authentication**: JWT tokens stored in localStorage
- **Protected Routes**: Client-side route protection using authentication state
- **Token Management**: Automatic token attachment via Axios interceptors
- **Session Handling**: Automatic logout on 401 responses

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Migrations**: Managed through drizzle-kit
- **Schema Location**: Centralized schema definitions in `/shared/schema.ts`
- **Connection**: Neon Database serverless connection

## Project Structure
- **Monorepo Setup**: Client, server, and shared code in separate directories
- **Shared Types**: Common TypeScript interfaces and Zod schemas
- **Component Organization**: UI components separated from business logic
- **Path Aliases**: Configured for clean imports using TypeScript path mapping

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database for production
- **Connection**: Uses `@neondatabase/serverless` driver

## UI Framework
- **shadcn/ui**: Complete component library with accessibility features
- **Radix UI**: Headless UI primitives for complex components
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Build tool with React plugin and runtime error overlay
- **Replit Integration**: Cartographer plugin for development environment
- **ESBuild**: Production build compilation for server code

## Third-party Services
- **Font Loading**: Google Fonts integration for typography
- **Development Banner**: Replit development environment indicator

## State Management
- **Zustand**: Lightweight state management with persistence middleware
- **React Query**: Server state synchronization and caching