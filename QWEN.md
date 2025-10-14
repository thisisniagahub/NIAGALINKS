# NIAGALINKS Project Context

## Project Overview

NIAGALINKS is an open-source link in bio tool that allows users to create a single link to connect with their audience. It's designed as a Next.js web application that provides features like page customization, analytics, trackable links, and privacy-centered approach. The app aims to help users easily manage their links and transform their online presence.

- **Official site**: [https://niagalinks.vercel.app](https://niagalinks.vercel.app)
- **Example page**: [https://niagalinks.vercel.app/maayez](https://niagalinks.vercel.app/maayez)
- **Type**: Next.js web application (v13.4.3)
- **License**: MIT

## Tech Stack

- **Language**: JavaScript/TypeScript
- **UI Library**: React
- **CSS Framework**: Tailwind CSS
- **Web Framework**: Next.js 13
- **Database**: MongoDB with Prisma ORM
- **Authentication**: NextAuth.js with Google OAuth and Supabase options
- **Analytics**: Tinybird platform
- **Styling**: Tailwind CSS with custom components

## Core Features

1. **Customize your page**: Users can customize their page with beautiful themes and color palettes
2. **Keep track of everything**: Get insights like views, clicks, countries, devices, etc.
3. **Shareable links**: Share unique links tailored for the user
4. **Privacy centered**: All links belong to users with no data selling

## Project Structure

```
NIAGALINKS/
├── __tests__/              # Test files
├── components/             # React components organized by functionality
│   ├── advanced/           # Advanced feature components
│   ├── ai/                 # AI-related components
│   ├── auth/               # Authentication components
│   ├── core/               # Core application components
│   ├── features/           # Feature-specific components
│   ├── layout/             # Layout components
│   ├── onboarding/         # Onboarding flow components
│   ├── qr/                 # QR code components
│   ├── shared/             # Shared components
│   ├── templates/          # Template components
│   └── utils/              # Utility components
├── config/                 # Configuration files
├── lib/                    # Library functions and utilities
├── pages/                  # Next.js pages
│   ├── admin/              # Admin dashboard pages
│   ├── api/                # API routes
│   ├── auth/               # Authentication pages
│   ├── login/              # Login page
│   ├── onboarding/         # Onboarding pages
│   ├── register/           # Registration page
│   ├── templates/          # Template pages
│   ├── _app.js            # Next.js app wrapper
│   ├── _document.js       # Custom Next.js document
│   ├── [handle].jsx       # Dynamic user handle page
│   ├── advanced-demo.jsx  # Advanced demo page
│   ├── ai-demo.jsx        # AI demo page
│   ├── index.jsx          # Home page
│   ├── qr-studio.jsx      # QR code studio page
│   └── test-auth.jsx      # Authentication test page
├── public/                 # Static assets
├── styles/                 # Global styles
├── utils/                  # Utility functions
├── prisma/                 # Prisma schema and migrations
├── .github/                # GitHub workflows and templates
├── .husky/                 # Git hooks
├── .next/                  # Next.js build output
├── .swc/                   # SWC compilation cache
└── logs/                   # Application logs
```

## Database Schema

The application uses MongoDB with Prisma ORM and has the following main models:

- **User**: Stores user information including profile details, links, and settings
- **Account**: Stores OAuth account information (for NextAuth integration)
- **Link**: Represents individual links with advanced features like scheduling, analytics, health monitoring, etc.
- **ClickEvent**: Tracks link clicks with detailed information (country, device, browser, etc.)

## API Routes

The API is organized in the `pages/api/` directory with:

- **ai/**: AI-related features
- **analytics/**: Analytics endpoints
- **auth/**: Authentication endpoints
- **categories/**: Category management
- **demo/**: Demo endpoints
- **links/**: Link management
- **qr/**: QR code functionality
- **templates/**: Template features
- **users/**: User management
- Various individual API endpoints for current user, customization, editing, etc.

## Environment Variables

The application requires several environment variables defined in `.env`:

- Database URL for MongoDB
- Supabase credentials (as alternative auth)
- NextAuth configuration
- OAuth provider credentials (Google, GitHub)
- AI API keys (GLM API)
- Application configuration
- Analytics and monitoring tokens

## Development Commands

- `npm run dev`: Start development server on http://localhost:3000
- `npm run build`: Build the application for production
- `npm run start`: Start production server
- `npm run lint`: Lint the code
- `npm run lint:fix`: Fix linting issues
- `npm run test`: Run tests
- `npm run test:watch`: Run tests in watch mode
- `npm run test:coverage`: Generate test coverage
- `npm run type-check`: Type check with TypeScript
- `npm run format`: Format code with Prettier
- `npm run analyze`: Analyze bundle size
- `npm run db:generate`: Generate Prisma client
- `npm run db:push`: Push Prisma schema to database
- `npm run db:migrate`: Run Prisma migrations
- `npm run db:studio`: Open Prisma Studio
- `npm run db:seed`: Seed database with initial data

## Authentication

The application supports multiple authentication methods:

- NextAuth.js with Google OAuth (primary)
- Supabase authentication (alternative)
- Client-side auth with localStorage (development)

## Key Features Implementation

1. **QR Code Generation**: Advanced QR styling with customization options
2. **Analytics**: Detailed tracking with country, device, browser, referrer data
3. **Link Scheduling**: Schedule links to be active during specific time periods
4. **Smart Rules**: Geo-targeting, device targeting, click limits, password protection
5. **Link Health Monitoring**: Monitor link status and response times
6. **Reactions & Engagement**: Track user interactions with links
7. **Rich Media**: Support for embedding media in links
8. **AI Features**: AI-powered content generation and optimization

## Frontend Architecture

The frontend is built with React and Next.js, using:

- Tailwind CSS for styling
- Radix UI components for accessibility
- Framer Motion for animations
- React Query for server state management
- Zustand for client state management
- NextAuth for authentication context
- React Hot Toast for notifications
- Recharts for data visualization
- QR Code libraries for QR generation

## Development Conventions

- Modern ES6+ JavaScript with React best practices
- Component-based architecture with clear separation of concerns
- TypeScript type checking (though project appears to use JS)
- ESLint for code linting with Next.js recommended rules
- Prettier for code formatting
- Husky for pre-commit hooks
- Jest for testing with React Testing Library
- Git hooks for code quality enforcement
- Prisma for database schema management
- Semantic commit messages encouraged

## Deployment

- Vercel deployment (primary hosting platform)
- Docker support with Dockerfile and docker-compose.yml
- Environment-specific configurations
- Production build optimizations
- Security headers configured in next.config.js
