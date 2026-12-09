# E-Commerce Platform

A scalable e-commerce platform built with a microservices architecture, using TypeScript, Node.js, and modern web technologies.

## Architecture

This project follows a monorepo structure managed with npm workspaces.

```text
ecommerce-platform/
├── apps/
│   └── storefront/          # Next.js frontend
├── services/
│   ├── user-service/        # Authentication and user management
│   ├── product-service/     # Planned
│   ├── cart-service/        # Planned
│   ├── order-service/       # Planned
│   ├── payment-service/     # Planned
│   └── notification-service/# Planned
├── docker-compose.yml
├── package.json
└── README.md
```

## Tech Stack

### Backend
- Node.js
- TypeScript
- Express.js
- PostgreSQL
- Prisma ORM
- Redis
- RabbitMQ

### Frontend
- Next.js
- React
- TypeScript

### Infrastructure and Tools
- Docker
- Supabase PostgreSQL
- Upstash Redis
- Git and GitHub
- Postman

## Current Progress

### User Service

Implemented features:

- User registration
- User login
- Password hashing with bcrypt
- JWT-based authentication
- Protected routes
- User profile retrieval
- User profile updates
- Account deletion
- Request validation
- Centralized error handling
- PostgreSQL integration with Prisma

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- A PostgreSQL database

### Installation

Clone the repository:

```bash
git clone https://github.com/OuazihZouhair/ecommerce-platform-microservices.git
cd ecommerce-platform
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create a `.env` file inside `services/user-service/` based on `.env.example`.

Configure the required environment variables:

```env
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=15m
PORT=3001
```

Never commit actual environment variables or credentials.

### Run the User Service

From the project root:

```bash
npm run dev:user-service
```

The service runs on:

```text
http://localhost:3001
```

### Build the User Service

```bash
npm run build:user-service
```

## API Endpoints

Base URL: `/api/users`

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/register` | Register a user | No |
| POST | `/login` | Authenticate a user | No |
| GET | `/me` | Retrieve user profile | Yes |
| PUT | `/me` | Update user profile | Yes |
| DELETE | `/me` | Delete user account | Yes |

## Development Approach

The platform is being developed incrementally, with each microservice implemented, tested, and integrated as the project evolves.

## License

This project is currently for educational and portfolio purposes.
