# Property Agent Management System

A fullstack application built with TypeScript for managing property agents.

## Tech Stack

- **Backend**: Node.js, Express.js, TypeScript
- **Frontend**: Vue 3, TypeScript, Vite
- **Storage**: In-memory (no database)

## Project Structure

```
src/
├── server/                 # Backend
│   ├── controllers/        # Request handlers (Single Responsibility)
│   ├── routes/             # API route definitions
│   ├── storage/            # Data access layer (Dependency Inversion)
│   ├── types/              # TypeScript interfaces
│   └── index.ts            # Express app entry point
│
└── client/                 # Frontend
    ├── components/         # Vue components (Single Responsibility)
    ├── services/           # API service layer (Separation of Concerns)
    ├── types/              # TypeScript interfaces
    ├── App.vue             # Main application component
    ├── main.ts             # Vue entry point
    └── index.html          # HTML template
```

## Quick Start

```bash
# Install dependencies
npm install

# Run the application
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/property-agents` | Get all agents |
| GET | `/api/property-agents/:id` | Get agent by ID |
| POST | `/api/property-agents` | Create agent |
| PUT | `/api/property-agents/:id` | Update agent |
| DELETE | `/api/property-agents/:id` | Delete agent |

## Property Agent Attributes

| Attribute | Type | Description |
|-----------|------|-------------|
| id | UUID | Unique identifier (auto) |
| firstName | String | Agent's first name |
| lastName | String | Agent's last name |
| email | String | Unique email address |
| mobileNumber | String | Contact number |
| createdAt | Date | Creation timestamp (auto) |
| updatedAt | Date | Last update timestamp (auto) |

## SOLID Principles Applied

- **Single Responsibility**: Controllers handle requests, storage handles data, services handle API calls
- **Open/Closed**: Types/interfaces allow extension without modification
- **Dependency Inversion**: Components depend on abstractions (interfaces/types)
- **Separation of Concerns**: Clear separation between server and client code

## Documentation

- [Data Model (ER Diagram)](./DATA_MODEL.md)
- [API Testing Guide](./TESTING.md)
- [Error Handling Strategy](./ERROR_HANDLING.md)

## Stretch Goal / Improvements

1. **Email Validation**: Frontend and backend validation
2. **Email Uniqueness**: Prevents duplicate emails
3. **Input Sanitization**: Trims whitespace
4. **Responsive Design**: Works on mobile and desktop
5. **Error Handling**: Comprehensive error messages
