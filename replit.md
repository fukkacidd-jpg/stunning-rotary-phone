# TikTok Clone - Full Stack Social Media Application

## Overview

This is a full-stack TikTok clone built with Next.js and React, featuring video uploading, user authentication, commenting, liking, and user profiles. The application provides a social media experience similar to TikTok, allowing users to view, upload, and interact with short-form video content.

The application uses client-side storage (localStorage) for data persistence and mock authentication, making it suitable for demonstration and learning purposes.

## Recent Changes

**October 30, 2025 - Firebase to Local Storage Migration**:
- Migrated from Firebase to fully local storage-based solution
- Removed all Firebase dependencies (firebase, react-firebase-hooks)
- Created custom authentication context (contexts/AuthContext.js) with mock Google sign-in
- Implemented local storage utilities (utils/localStorage.js) for posts, comments, and likes
- Updated all components to use local auth and storage
- Configured Next.js for Replit environment (binding to 0.0.0.0:5000)
- Fixed SSR issues with localStorage access using typeof window checks
- App now runs entirely client-side without external database dependencies

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: Next.js 13 with React 18
- Pages-based routing (pre-App Router architecture)
- Server-side rendering capabilities
- Static optimization for performance

**UI/UX Layer**:
- Tailwind CSS for utility-first styling
- Framer Motion for animations and transitions
- Custom scrollbar styling with tailwind-scrollbar plugins
- Responsive design patterns

**Component Structure**:
- Atomic design with reusable components (Header, Post, Comments, etc.)
- Page-level components for routes (index, detail, user profile, auth)
- Skeleton loaders for improved perceived performance
- Custom hooks for file selection and upload handling

### State Management

**Authentication Context**:
- React Context API for global user state
- Mock authentication system simulating Google OAuth
- Persistent sessions via localStorage

**Data Flow**:
- Client-side state management with useState and useEffect
- Props drilling for component communication
- Real-time UI updates through polling (1-second intervals for posts)

### Data Storage

**Client-Side Storage**:
- localStorage as the primary data persistence layer
- Key-value storage for posts, users, and interactions
- Utility functions for CRUD operations (utils/localStorage.js)

**Data Models**:
- Posts: video content with metadata (caption, topic, likes, comments)
- Users: mock user profiles with avatars and usernames
- Comments: nested within post objects with timestamps
- Likes: arrays of user IDs stored per post

### Video Handling

**Upload System**:
- FileReader API for client-side video processing
- Base64 encoding for video storage in localStorage
- Custom useSelectFile hook for file management
- Support for video preview and validation

**Playback Features**:
- Native HTML5 video element with custom controls
- Play/pause toggling
- Mute/unmute functionality
- Hover-based interaction states

### Routing Architecture

**Page Structure**:
- `/` - Home feed with infinite scroll-style post list
- `/auth/signin` - Mock authentication page
- `/detail/[id]` - Individual video detail view
- `/user/[id]` - User profile with uploaded videos
- `/pin/create` - Video upload interface

**Navigation**:
- Next.js Link component for client-side transitions
- useRouter hook for programmatic navigation
- Dynamic route parameters for user and video pages

### Authentication System

**Mock Implementation**:
- Simulated Google OAuth flow
- Generated mock users with faker.js
- Session persistence through localStorage
- Protected routes via useAuth context

**Rationale**: Mock authentication allows for demonstration without external dependencies or API keys, simplifying development and deployment.

### UI/UX Features

**Interaction Patterns**:
- Like/unlike with optimistic UI updates
- Comment system with real-time rendering
- Share functionality with social platform options
- Topic-based content filtering

**Visual Feedback**:
- Loading skeletons during data fetch
- Toast notifications for user actions
- Smooth animations with Framer Motion
- Hover states and interactive elements

### Styling Architecture

**Tailwind CSS Approach**:
- Utility-first CSS methodology
- Custom component classes in globals.css
- Responsive breakpoints (mobile-first)
- Custom scrollbar styling plugins

**Design Tokens**:
- Color scheme matching TikTok brand (pink/purple accents)
- Consistent spacing and typography
- Custom animations and transitions

## External Dependencies

### Core Framework Dependencies

**Next.js Ecosystem**:
- `next@13.0.0` - React framework with SSR
- `react@18.2.0` - UI library
- `react-dom@18.2.0` - React rendering

### UI/Animation Libraries

**Styling & Animation**:
- `tailwindcss@3.2.1` - Utility-first CSS framework
- `framer-motion@7.6.3` - Animation library
- `tailwind-scrollbar@2.0.1` - Custom scrollbar styling
- `tailwind-scrollbar-hide@1.1.7` - Scrollbar visibility control

### Utility Libraries

**Data & Time**:
- `@faker-js/faker@7.6.0` - Mock data generation for users/suggestions
- `moment@2.29.4` - Date formatting and relative time display

**Icons & Visual Elements**:
- `react-icons@4.6.0` - Icon library (multiple icon sets)
- `react-loader-spinner@5.3.4` - Loading indicators

**User Feedback**:
- `react-hot-toast@2.4.0` - Toast notification system

### Image Hosting

**External Sources**:
- `images.unsplash.com` - Stock images for placeholders
- `i.pravatar.cc` - Avatar generation service
- Configured in `next.config.js` image domains

### Build Tools

**Development Dependencies**:
- `autoprefixer@10.4.13` - CSS vendor prefixing
- `postcss@8.4.18` - CSS transformation
- `eslint@8.26.0` - Code linting
- `eslint-config-next@13.0.0` - Next.js ESLint configuration

### Notable Architectural Decisions

**localStorage vs Database**: 
- Chosen for simplicity and zero-configuration deployment
- Eliminates need for backend API or database setup
- Suitable for demonstration and learning purposes
- Trade-off: Data is not persistent across browsers/devices

**Mock Authentication**:
- Avoids OAuth configuration complexity
- No API keys or secrets required
- Instant setup for development
- Trade-off: Not production-ready

**Client-Side Only**:
- No backend API layer
- All data processing happens in browser
- Simplifies deployment (static hosting)
- Trade-off: Limited scalability and no data synchronization