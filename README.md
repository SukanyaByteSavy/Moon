# Code Review System

An AI-driven code review system for analyzing Java code snippets with a modern React frontend and Spring Boot backend.

## Project Structure

```
mooon/
├── backend/          # Spring Boot REST API
├── frontend/         # React web application
└── database/         # PostgreSQL initialization scripts
```

## Technology Stack

### Backend

- Java 17
- Spring Boot 3.4.1
- Spring Security (JWT authentication)
- Spring Data JPA
- PostgreSQL / H2 Database
- Maven

### Frontend

- React 18
- Axios (API calls)
- React Router DOM
- Modern CSS

### Database

- PostgreSQL 15

## Features

- User authentication (register/login with JWT)
- Code snippet submission
- AI-powered code review
- Static code analysis (Checkstyle, PMD, SpotBugs)
- Review history tracking
- User dashboard

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Java 17
- Docker and Docker Compose (recommended)
- Maven 3.6+

### Installation

1. Clone the repository

```bash
cd C:/Users/sumee/mooon
```

2. Set up the backend

```bash
cd backend
# The application uses H2 by default for development
# To use PostgreSQL, update application.properties
mvn clean install
```

3. Set up the frontend

```bash
cd frontend
npm install
cp .env.example .env
```

4. Start the database (if using PostgreSQL)

```bash
cd backend
docker-compose up -d postgres
```

### Running the Application

#### Option 1: Using Docker Compose (Recommended)

```bash
cd backend
docker-compose up
```

This will start both the PostgreSQL database and the backend API.

#### Option 2: Running Separately

**Start the backend:**

```bash
cd backend
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`

**Start the frontend:**

```bash
cd frontend
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token

### Code Snippets

- `POST /api/snippets` - Submit a code snippet
- `GET /api/snippets/my` - Get current user's snippets
- `GET /api/snippets/{id}` - Get snippet by ID
- `DELETE /api/snippets/{id}` - Delete a snippet

### Reviews

- `GET /api/reviews/snippet/{snippetId}` - Get reviews for a snippet
- `POST /api/reviews/{snippetId}` - Request a new review

## Default Credentials

For development/testing, you can use:

- Username: `demo_user`
- Password: `password` (hashed in database)

## Database Schema

The system uses the following main tables:

- `users` - User accounts
- `code_snippets` - Submitted code snippets
- `code_reviews` - Review results
- `review_issues` - Individual issues found in reviews

## Development

### Backend Development

The backend uses:

- Spring Boot DevTools for hot reload
- Lombok for reducing boilerplate
- H2 console available at `/h2-console` (dev mode)

### Frontend Development

The frontend uses Create React App with:

- Hot module reloading
- Component-based architecture
- API service layer for backend communication

## Building for Production

### Backend

```bash
cd backend
mvn clean package
java -jar target/java-code-review-1.0.0.jar
```

### Frontend

```bash
cd frontend
npm run build
```

The build output will be in `frontend/build/` directory.

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is for educational purposes.

## Support

For issues and questions, please create an issue in the repository.
