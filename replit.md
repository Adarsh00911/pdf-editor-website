# Free PDF Text & Font Editor

## Overview

A browser-based PDF text editor that allows users to upload PDF files, edit text content, customize fonts and colors, and download the modified PDF. The application runs entirely in the browser with client-side PDF processing, ensuring user privacy and no server-side file storage.

**Key Features:**
- Client-side PDF rendering and editing using PDF.js and pdf-lib
- Font customization (size, family, color, alignment)
- Text overlay system for adding/editing text on PDF pages
- Multi-page PDF navigation with zoom controls
- Drag-and-drop file upload
- Dark/light theme support
- Responsive design with glassmorphism UI

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack:**
- **React 18** with TypeScript for component-based UI
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management
- **Vite** as the build tool and development server

**UI Component System:**
- **shadcn/ui** components built on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- Component library follows "New York" style variant
- Glassmorphism design pattern with backdrop blur and transparency effects

**Design System:**
- Custom color system with HSL-based tokens supporting light/dark modes
- Comprehensive spacing, typography, and elevation utilities
- Responsive breakpoints: mobile (<768px), tablet (768-1199px), desktop (1200px+)
- Custom animations (fade-in, slide-up, pulse, hover elevations)

**State Management:**
- Local React state for PDF editor functionality
- Context API for theme management (ThemeProvider)
- Form state handled by react-hook-form with Zod validation

### Backend Architecture

**Server Framework:**
- **Express.js** with TypeScript for the API server
- Custom Vite middleware integration for HMR in development
- Session-based architecture prepared (though authentication not yet implemented)

**Current Implementation:**
- Minimal backend with placeholder routes (`server/routes.ts`)
- In-memory storage interface (`MemStorage`) for future user/session data
- Server primarily serves the Vite-built frontend in production

**API Design:**
- RESTful conventions with `/api` prefix for all endpoints
- JSON request/response format
- Centralized error handling and request logging middleware

### Data Storage Solutions

**Database:**
- **PostgreSQL** with Drizzle ORM configured
- **Neon Database** serverless driver (`@neondatabase/serverless`)
- Schema-first approach using Drizzle's type-safe query builder
- Migration system configured via `drizzle-kit`

**Current Schema:**
- Users table with username/password fields (minimal auth scaffold)
- UUID primary keys with PostgreSQL's `gen_random_uuid()`
- Zod schemas derived from Drizzle tables for validation

**Storage Strategy:**
- No PDF file storage on server (all processing client-side)
- Future: User accounts would store preferences/settings only
- In-memory fallback storage (`MemStorage`) for development without database

### PDF Processing Architecture

**Client-Side PDF Handling:**
- **PDF.js** for rendering PDF pages to canvas elements
- **pdf-lib** for creating modified PDFs with text overlays
- Text overlay system stores modifications in component state
- Canvas-based rendering with zoom/scale transformations

**Processing Flow:**
1. User uploads PDF via drag-drop or file input
2. PDF.js loads and renders pages to canvas
3. User clicks canvas to add text overlays with customizable properties
4. Text overlays rendered on top of canvas using 2D context
5. On export, pdf-lib creates new PDF with embedded text overlays
6. Modified PDF downloaded directly to user's device

**Font System:**
- Limited to PDF standard fonts (Helvetica, Times, Courier and variants)
- Font mapping layer converts user selections to PDF-compatible fonts
- Size, color, and alignment controls for each text overlay

### Authentication and Authorization

**Current State:**
- Basic user schema exists but no active authentication
- Placeholder for session-based auth using `connect-pg-simple`
- Express session middleware configured but not utilized

**Planned Architecture:**
- Session-based authentication (no JWT implementation)
- PostgreSQL session store for persistence
- User registration/login with hashed passwords
- Optional: OAuth integration for social login

### External Dependencies

**PDF Libraries:**
- `pdfjs-dist` (v3.x) - Mozilla's PDF.js for rendering and parsing
- `pdf-lib` - Creating and modifying PDF documents
- PDF.js worker loaded from CDN: `cdnjs.cloudflare.com/ajax/libs/pdf.js/`

**UI Component Libraries:**
- `@radix-ui/*` - Headless UI primitives (20+ components)
- `lucide-react` - Icon library
- `embla-carousel-react` - Carousel component
- `cmdk` - Command menu component
- `class-variance-authority` - Component variant management

**Form and Validation:**
- `react-hook-form` - Form state management
- `zod` - Schema validation
- `@hookform/resolvers` - Zod integration with react-hook-form
- `drizzle-zod` - Generate Zod schemas from Drizzle tables

**Development Tools:**
- `@replit/vite-plugin-*` - Replit-specific Vite plugins (dev banner, error modal, cartographer)
- `tsx` - TypeScript execution for development server
- `esbuild` - Server-side bundling for production

**Database and ORM:**
- `drizzle-orm` - Type-safe SQL query builder
- `@neondatabase/serverless` - Serverless PostgreSQL driver
- `drizzle-kit` - Schema migrations and introspection

**Utilities:**
- `date-fns` - Date manipulation
- `nanoid` - Unique ID generation
- `clsx` + `tailwind-merge` - Conditional className utilities

**Google Fonts:**
- `Inter` - Body text and UI elements
- `Poppins` - Headings and buttons
- Loaded via Google Fonts CDN in HTML head