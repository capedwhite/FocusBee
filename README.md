# Focusbee

Focusbee is a modern learning platform that turns YouTube videos into structured educational content. The app currently supports user authentication, admin course creation, and AI-powered course processing for generating summaries, flashcards, and MCQ questions.

## What we have built so far

So far, the project includes:

- A monorepo setup using pnpm and Turborepo
- A Next.js frontend for the user experience
- A Fastify backend API for authentication and course management
- Prisma + PostgreSQL for data persistence
- Redis + BullMQ for background course processing
- AI-powered content generation using Groq
- A reusable UI package for shared components

## Main technologies

### Languages

- TypeScript for the full stack
- SQL through Prisma models

### Frontend

- Next.js 16
- React 19
- Tailwind CSS
- React Hook Form + Zod
- Axios

### Backend

- Fastify
- Prisma ORM
- PostgreSQL
- Redis
- BullMQ
- Argon2 for password hashing
- JWT for authentication

### AI / Processing

- Groq SDK for AI-generated learning material
- Background worker pipeline for video processing

## Project structure

```text
apps/
  api/           # Backend API and processing logic
    app.ts
    controller/
    middleware/
    plugins/
    prisma/
    queue/
    redis/
    routes/
    services/
    workers/
  web/           # Frontend application
    app/
    components/
    context/
    lib/
packages/
  ui/            # Shared UI components
  eslint-config/
  typescript-config/
```

## How the folders are organized

### apps/api

This is the backend. It contains:

- Routes for authentication and courses
- Controllers for request handling
- Middleware for auth and permission checks
- Prisma schema and database connection
- Queue setup for background jobs
- Worker logic for processing uploaded course content
- AI service functions for transcript analysis and content generation

### apps/web

This is the frontend. It contains:

- Pages for login, signup, dashboard, and course views
- Shared components like navbar and landing page
- Auth context for managing user sessions
- API client utilities

### packages/ui

This package holds reusable UI components that can be shared across apps.

## Application flow

The current flow of the application is:

1. A user opens the web app.
2. The frontend sends authentication requests to the API.
3. Admin users can create a course by providing a YouTube link.
4. The API saves the course as a draft and queues a background job.
5. A worker fetches the video transcript, splits it into chunks, and sends it to the AI service.
6. The AI generates:
   - flashcards
   - summaries
   - real-world explanations
   - MCQ questions
7. The processed content is saved in the database.
8. The course status changes from draft/processing to published, and it becomes available to users.

## Current status

The project is currently in the early-to-mid development stage with the core foundation in place:

- project setup complete
- monorepo structure ready
- frontend and backend connected
- authentication implemented
- course creation and AI background processing pipeline implemented

## Getting started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Create a `.env` file in the API app with values such as:

```env
DATABASE_URL=your_postgres_connection_string
REDIS_URL=your_redis_connection_string
GROQ_API_KEY=your_groq_api_key
PORT=4000
HOST=0.0.0.0
```

### 3. Run the project

```bash
pnpm dev
```

This starts the full development environment for the monorepo.

## Notes

This repo is still evolving, and the next steps will likely include:

- improving the frontend experience
- adding better admin dashboards
- refining the course processing workflow
- adding tests and deployment setup
