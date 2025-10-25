# Chirp - Twitter Clone

A Twitter-like social media application built with Next.js, tRPC, Prisma, and PostgreSQL.

## Features

- User authentication with Clerk
- Create, read, and delete posts
- Like posts
- Reply to posts
- User profiles
- Infinite scroll pagination

## Prerequisites

- Node.js 18+ and npm/pnpm
- PostgreSQL database
- Clerk account for authentication

## Setup

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Copy the example environment file:

```bash
cp .env.example .env
```

4. Update `.env` with your credentials:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Your Clerk publishable key
   - `CLERK_SECRET_KEY`: Your Clerk secret key

5. Run database migrations:

```bash
npm run migrate-dev
```

6. Seed the database (optional):

```bash
npm run db-seed
```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with database migrations and seeding
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm run prisma-studio` - Open Prisma Studio database viewer
- `npm run db-reset` - Reset database and re-run migrations

## Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: tRPC, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: Clerk
- **Testing**: Vitest
