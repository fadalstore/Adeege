# Overview

This is a modern e-commerce platform called "Take.so" specifically designed for Somaliland merchants. It's a full-stack web application that enables users to create online stores, manage products, and process orders with integrated local payment methods (EVC Plus, Edahab, Golis Saad) alongside global payment solutions (Stripe, PayPal). The platform provides a complete solution for merchants to establish their online presence with features like WhatsApp ordering, mobile-optimized storefronts, and comprehensive analytics.

# User Preferences

Preferred communication style: Simple, everyday language.
Primary language: Somali (Af-Soomaali) - User communicates in Somali and prefers responses in Somali.
Platform focus: E-commerce platform for Somaliland market with global payment integration.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Zustand for auth and cart state with persistence
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom color scheme and responsive design
- **Data Fetching**: TanStack Query for server state management with custom query client

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Development**: Hot reload with Vite middleware integration
- **Storage**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful API with structured error handling and request logging

## Database & Schema Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (Neon serverless ready)
- **Schema**: Comprehensive e-commerce schema including:
  - Users (merchants with role-based access)
  - Stores (multi-store support per user)
  - Products (with inventory tracking and media)
  - Orders (with status tracking)
  - Cart items (session-based shopping cart)

## Authentication & Authorization
- **Session Management**: Server-side session storage with connect-pg-simple
- **User Roles**: Role-based access (merchant, admin)
- **Client State**: Persistent auth state with Zustand

## External Dependencies

### Payment Integrations
- **Local Payments**: EVC Plus (Telesom), Edahab, Golis Saad banking
- **Global Payments**: Stripe, PayPal
- **Alternative**: Cash on delivery option

### Database & Hosting
- **Database**: Neon serverless PostgreSQL
- **ORM**: Drizzle with automatic migrations
- **Development**: Replit integration with runtime error handling

### UI & Design
- **Component Library**: Radix UI primitives
- **Design System**: shadcn/ui with New York style
- **Icons**: Lucide React icons, React Icons for brands
- **Styling**: Tailwind CSS with CSS variables for theming

### Development Tools
- **Build**: Vite with React plugin
- **TypeScript**: Full type safety across client/server/shared
- **Development**: Hot reload, error overlay, Replit cartographer
- **Package Management**: npm with lockfile

### Third-party Services
- **WhatsApp Integration**: Direct WhatsApp messaging for orders
- **Image Handling**: URL-based image storage (expandable to CDN)
- **Form Handling**: React Hook Form with Zod validation
- **Date Handling**: date-fns for date manipulation