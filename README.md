# FamilyChores ReactVersion3

## Project Overview
A family chore management system built with a Node.js/Express backend and designed for a React frontend. This branch contains a complete, production-ready backend with a clean slate for React frontend development.

## 🔄 Version History
- **SvelteVersion1**: Initial implementation
- **SvelteVersion2**: Enhanced with animations and isolated development
- **ReactVersion3**: Fresh start with React framework (current branch)

## Current Structure

### ✅ Backend (Complete & Production Ready)
```
backend/
├── src/
│   ├── app.ts                 # Express app configuration
│   ├── server.ts              # Main server entry point
│   ├── middleware/            # Express middleware
│   │   ├── auth.ts           # JWT authentication
│   │   ├── cors.ts           # CORS configuration
│   │   └── validation.ts     # Request validation
│   ├── routes/               # API route handlers
│   │   ├── assignments.ts    # Assignment management
│   │   ├── auth.ts          # User authentication
│   │   ├── chores.ts        # Chore management
│   │   ├── people.ts        # Family member management
│   │   ├── roster.ts        # Rotating schedules
│   │   ├── timezones.ts     # Time period management
│   │   └── users.ts         # User account management
│   ├── utils/               # Utility functions
│   │   ├── database.ts      # Database connection
│   │   ├── encryption.ts    # Password hashing
│   │   ├── swagger.ts       # API documentation
│   │   └── validation.ts    # Validation schemas
│   └── types/
│       └── index.ts         # TypeScript type definitions
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── seed.ts              # Development data seeding
│   └── migrations/          # Database migrations
├── package.json             # Backend dependencies
├── tsconfig.json           # TypeScript configuration
└── Dockerfile              # Container configuration
```

### 🚀 Infrastructure (Ready for Deployment)
- **Docker Compose**: Multi-container setup with PostgreSQL
- **Database**: Fully configured with Prisma ORM
- **API Documentation**: Swagger UI at `/api-docs`

**Backend API (Port 4001)**
- ✅ Express.js server with TypeScript
- ✅ PostgreSQL database with Docker
- ✅ Prisma ORM with complete schema
- ✅ JWT authentication middleware
- ✅ CORS and security middleware
- ✅ Rate limiting and compression
- ✅ Database seeding with sample data
- ✅ Swagger API documentation at `/api-docs`

**Working API Endpoints**
- ✅ `GET /health` - Server health check
- ✅ `GET /api/people` - Get all family members
- ✅ `POST /api/people` - Create new person
- ✅ `PUT /api/people/:id` - Update person
- ✅ `DELETE /api/people/:id` - Delete person
- ✅ `GET /api/chores` - Get all chores
- ✅ `POST /api/chores` - Create new chore
- ✅ `PUT /api/chores/:id` - Update chore
- ✅ `DELETE /api/chores/:id` - Delete chore
- ✅ `GET /api/timezones` - Get all time zones
- ✅ `POST /api/timezones` - Create new timezone
- ✅ `PUT /api/timezones/:id` - Update timezone
- ✅ `DELETE /api/timezones/:id` - Delete timezone
- ✅ `GET /api/assignments` - Get all assignments
- ✅ `POST /api/assignments` - Create new assignment
- ✅ `PUT /api/assignments/:id` - Update assignment
- ✅ `DELETE /api/assignments/:id` - Delete assignment
- ✅ `POST /api/auth/login` - User authentication
- ✅ `POST /api/auth/register` - User registration
- ✅ `POST /api/auth/logout` - User logout

**Database Schema**
- ✅ Users (authentication)
- ✅ People (family members)
- ✅ Chores (tasks to be done)
- ✅ Timezones (scheduling periods)
- ✅ Assignments (chore assignments)
- ✅ Rosters (rotating schedules)
- ✅ Complete relationships and constraints

## Quick Start

### Prerequisites
- Node.js 18+ 
- Docker & Docker Compose
- Git

### Setup & Run
```bash
# Clone and navigate
git clone https://github.com/OSP-SBROWN/FamilyChoresApp.git
cd FamilyChoresApp
git checkout ReactVersion3

# Start backend and database
docker-compose up -d

# Install backend dependencies
cd backend
npm install

# Run database migrations
npx prisma migrate dev

# Seed development data
npx prisma db seed

# Start backend in development mode
npm run dev
```

### Access Points
- **Backend API**: http://localhost:4001
- **API Documentation**: http://localhost:4001/api-docs
- **Database**: PostgreSQL on localhost:5432
- **Frontend**: *Ready for React implementation*

## API Overview

### Core Entities
| Entity | Purpose | Key Features |
|--------|---------|--------------|
| **Users** | Authentication & account management | JWT auth, password hashing |
| **People** | Family members who do chores | Profile management, assignment tracking |
| **Timezones** | Time periods for chores | Configurable periods (e.g., "Before Breakfast") |
| **Chores** | Task definitions | Descriptions, frequency, difficulty |
| **Assignments** | Links people to chores in timezones | Flexible scheduling system |
| **Rosters** | Rotating assignment schedules | Automated rotation logic |

## Frontend Architecture Plan

### Recommended React Stack
```
frontend/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Base components (Button, Input, etc.)
│   │   ├── forms/           # Form components
│   │   ├── layout/          # Layout components
│   │   └── features/        # Feature-specific components
│   ├── pages/               # Route components
│   │   ├── Dashboard.tsx
│   │   ├── People.tsx
│   │   ├── Chores.tsx
│   │   ├── Timezones.tsx
│   │   └── Assignments.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useApi.ts
│   │   ├── useAuth.ts
│   │   └── useDragDrop.ts
│   ├── services/            # API service layer
│   │   ├── api.ts          # Base API client
│   │   ├── auth.ts         # Authentication service
│   │   └── entities/       # Entity-specific services
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   └── styles/              # Global styles and themes
├── public/                  # Static assets
├── package.json
└── vite.config.ts          # Vite configuration
```

### Technology Recommendations

#### Core Framework
- **React 18+** with TypeScript
- **Vite** for build tooling and development server
- **React Router** for client-side routing

#### State Management
- **React Query (TanStack Query)** for server state
- **Zustand** for client state (lightweight alternative to Redux)
- **React Hook Form** for form state

#### Styling & UI
- **Tailwind CSS** for utility-first styling
- **Headless UI** for accessible base components
- **React Hot Toast** for notifications
- **Framer Motion** for animations

#### Development Tools
- **ESLint + Prettier** for code quality
- **Vitest** for testing
- **Storybook** for component development
- **TypeScript** for type safety

## Key Features to Implement

### 1. Dashboard Overview
- Family member status
- Today's assignments
- Completed chores tracking
- Quick actions

### 2. People Management
- Add/edit family members
- Assign roles and preferences
- Track completion history

### 3. Timezone Configuration
- Create time periods (e.g., "Before Breakfast", "After School")
- Drag-and-drop reordering
- Visual timeline representation

### 4. Chore Management
- Create chore templates
- Set frequency and difficulty
- Categorization system

### 5. Assignment System
- Assign chores to people in specific timezones
- Flexible scheduling options
- Override and exception handling

### 6. Roster Management
- Automated rotation schedules
- Fair distribution algorithms
- Manual adjustments

## Development Workflow

### Phase 1: Foundation
1. Set up React + Vite project
2. Configure TypeScript and ESLint
3. Set up Tailwind CSS
4. Create base API client

### Phase 2: Core Components
1. Implement authentication flow
2. Create base UI components
3. Set up routing structure
4. Implement error boundaries

### Phase 3: Feature Development
1. People management interface
2. Timezone configuration
3. Chore management
4. Assignment system

### Phase 4: Polish & Deploy
1. Implement drag-and-drop
2. Add animations and transitions
3. Mobile responsiveness
4. Performance optimization

## Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/familychores"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
NODE_ENV="development"
PORT=4001
```

### Frontend (.env)
```env
VITE_API_BASE_URL="http://localhost:4001/api"
```

## Migration from SvelteVersion2

### What Was Kept
- ✅ Complete backend implementation
- ✅ Database schema and migrations
- ✅ API documentation
- ✅ Docker configuration
- ✅ Authentication system

### What Was Removed
- ❌ SvelteKit frontend (complex and hard to maintain)
- ❌ Isolated development pages (experimental)
- ❌ Svelte-specific configurations

### Lessons Learned
1. **Backend architecture** works excellently
2. **API design** is solid and well-documented
3. **Isolated development** approach was beneficial
4. **Complex animations** should be implemented incrementally
5. **Simple, working solutions** are better than complex ones

## Next Steps

1. **Initialize React Project**
   ```bash
   npm create vite@latest frontend -- --template react-ts
   ```

2. **Install Core Dependencies**
   ```bash
   npm install @tanstack/react-query react-router-dom
   npm install tailwindcss @headlessui/react
   npm install react-hook-form @hookform/resolvers zod
   ```

3. **Set Up Development Environment**
   - Configure Tailwind CSS
   - Set up API client
   - Create base components

4. **Implement Authentication**
   - Login/register forms
   - Protected routes
   - Token management

5. **Build Core Features**
   - Follow the component architecture plan
   - Implement one feature at a time
   - Test thoroughly before moving to next feature

## Support & Documentation

- **API Documentation**: http://localhost:4001/api-docs
- **Database Schema**: `backend/prisma/schema.prisma`
- **Environment Setup**: See docker-compose.yml
- **Previous Implementation**: See `SVELTE_IMPLEMENTATION_DOCUMENTATION.md`

---

**Ready for React development with a solid, tested backend foundation!** 🚀

   cd ../frontend
   npm install
   cd ..
   ```

3. **Start the database**
   ```bash
   docker-compose up -d
   ```

4. **Setup the database**
   ```bash
   cd backend
   npm run db:push
   npm run db:seed
   ```

5. **Start the development servers**
   ```bash
   # Terminal 1: Start backend
   cd backend
   npm run dev

   # Terminal 2: Start frontend
   cd frontend
   npm run dev
   ```

### Environment Variables

Create `.env` files in both root and backend directories:

**backend/.env**
```env
NODE_ENV=development
PORT=4001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/family_chores
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=24h
```

**frontend/.env**
```env
VITE_API_BASE_URL=http://localhost:4001
```

## 📡 API Documentation

### Base URLs
- **Backend API**: `http://localhost:4001`
- **Frontend App**: `http://localhost:5173`

### Health Check
```http
GET /health
```

### People Management
```http
GET /api/people              # Get all people
GET /api/people/:id          # Get person by ID
POST /api/people             # Create new person
PUT /api/people/:id          # Update person
DELETE /api/people/:id       # Delete person
PUT /api/people/:personId/ability  # Update person abilities
```

### Chore Management
```http
GET /api/chores              # Get all chores
GET /api/chores/:id          # Get chore by ID
POST /api/chores             # Create new chore
PUT /api/chores/:id          # Update chore
DELETE /api/chores/:id       # Delete chore
```

### Timezone Management
```http
GET /api/timezones           # Get all timezones
GET /api/timezones/:id       # Get timezone by ID
```

### Sample Response
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Mom",
      "colorCode": "#FF6B6B",
      "workloadWeighting": "1.2",
      "creator": {
        "username": "admin",
        "email": "admin@familychores.com"
      }
    }
  ],
  "count": 4
}
```

## 🔧 Development Scripts

### Root Directory
```bash
npm run kill-ports          # Kill processes on ports 4000-4001
```

### Backend Directory
```bash
npm run dev                  # Start development server
npm run build                # Build TypeScript
npm run start                # Start production server
npm run db:generate          # Generate Prisma client
npm run db:push              # Push schema to database
npm run db:seed              # Seed database with sample data
npm run db:reset             # Reset and reseed database
```

### Frontend Directory
```bash
npm run dev                  # Start development server (Vite)
npm run build                # Build for production
npm run preview              # Preview production build
npm run check                # Type checking
npm run check:watch          # Type checking in watch mode
npm run lint                 # ESLint checking
npm run format               # Prettier formatting
```

## 🗃️ Sample Data

The database is seeded with:
- **Admin User**: admin@familychores.com
- **Family Members**: Mom, Dad, Alice (age 15), Bob (age 13)
- **Chores**: Dishwashing, Vacuuming, Take Out Trash
- **Timezones**: Before/After Breakfast, Lunch, Dinner, Bedtime

## 🔄 Port Configuration

- **Frontend (SvelteKit)**: 5173
- **Backend API**: 4001
- **PostgreSQL**: 5432

## 📁 Project Structure

```
FamilyChoresV3/
├── frontend/
│   ├── src/
│   │   ├── routes/          # SvelteKit pages
│   │   │   ├── +layout.svelte
│   │   │   ├── +page.svelte # Dashboard
│   │   │   ├── chores/      # Chore management
│   │   │   ├── people/      # People management
│   │   │   └── settings/    # Settings
│   │   ├── lib/
│   │   │   ├── api.ts       # API client
│   │   │   └── components/  # Reusable components
│   │   └── app.html
│   ├── static/              # Static assets
│   ├── tailwind.config.js   # Tailwind configuration
│   ├── vite.config.ts       # Vite configuration
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript type definitions
│   │   └── app.ts           # Express app configuration
│   ├── prisma/
│   │   ├── schema.prisma    # Database schema
│   │   └── seed.ts          # Database seeding
│   └── package.json
├── docker-compose.yml       # PostgreSQL container
├── package.json             # Root scripts
└── README.md
```

## 🚀 Next Steps

1. **Complete Drag-and-Drop**
   - Fix cross-container horizontal dragging constraints
   - Implement visual snap-to-grid functionality
   - Add drag-and-drop persistence to backend

2. **Authentication Integration**
   - Implement authentication endpoints
   - Add login/register pages
   - Integrate JWT authentication in frontend

3. **Assignment Management**
   - Build assignment scheduling logic
   - Add calendar view for assignments
   - Implement workload balancing

4. **Advanced Features**
   - Real-time updates with WebSockets
   - Push notifications
   - Mobile app with Capacitor
   - Advanced reporting and analytics

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Drag-and-Drop**: Intuitive kanban-style chore organization
- **Modal Management**: Clean modal interfaces with proper focus handling
- **Visual Feedback**: Smooth animations and transitions
- **Accessibility**: ARIA labels and keyboard navigation support
- **Modern Styling**: Tailwind CSS with custom color schemes

## 🤝 Contributing

This is a personal project, but contributions are welcome! Please ensure:
- TypeScript type safety
- Proper error handling
- Database transaction safety
- API response consistency

## 📝 License

Private project - All rights reserved.

---

**Last Updated**: August 2, 2025  
**Version**: 3.0.0  
**Backend Status**: ✅ Core API Functional  
**Frontend Status**: ✅ SvelteKit Implementation Complete  
**Current Branch**: SvelteVersion1  
