# ERP Frontend + Spring Boot Backend

This workspace contains:

- A React + Vite frontend in the project root
- A Spring Boot backend in [`backend`](./backend)

## Frontend

Create a `.env` file from `.env.example` if you want to override the default API URL:

```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

Run the frontend:

```bash
npm install
npm run dev
```

## Backend

The backend is now a broader Spring Boot application with:

- Spring Security JWT authentication
- Role-based authorization for `ADMIN`, `TEACHER`, and `STUDENT`
- JPA entities and relationships for users, departments, courses, enrollments, notices, files, and email verification tokens
- Repository + service layers
- OAuth2 login hooks that convert OAuth success into ERP JWT-based SSO-style access
- Multipart file upload and file download APIs
- Centralized exception handling
- SLF4J logging in services
- Swagger / OpenAPI docs
- Email verification flow
- Live MySQL-backed users, dashboards, and role data

### Main APIs

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `POST /api/auth/verify-email`
- `POST /api/auth/resend-verification`
- `GET /api/auth/me`
- `GET|POST|PUT|DELETE /api/departments`
- `GET|POST|PUT|DELETE /api/users`
- `GET|POST|PUT|DELETE /api/courses`
- `GET|POST|PUT|DELETE /api/notices`
- `GET|POST|PUT /api/enrollments`
- `POST /api/files/upload`
- `GET /api/files`
- `GET /api/files/{id}/download`
- Existing portal endpoints used by the frontend:
  - `GET /api/admin/dashboard`
  - `GET /api/teacher/dashboard`
  - `GET /api/student/dashboard`
  - `GET /api/{role}/profile`
  - `GET /api/{role}/sections/{slug}`

### Swagger

When the backend is running:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

### Database

The backend is configured for MySQL by default:

- Host: `${DB_HOST}` default `localhost`
- Port: `${DB_PORT}` default `3306`
- Database: `${DB_NAME}` default `erp_backend`
- Username: `${DB_USERNAME}` default `root`
- Password: `${DB_PASSWORD}` default `root`

Default JDBC URL:

```text
jdbc:mysql://${DB_HOST:localhost}:${DB_PORT:3306}/${DB_NAME:erp_backend}?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
```

JPA schema mode:

- `spring.jpa.hibernate.ddl-auto=update`

### Run Backend

From the `backend` folder:

```bash
mvn spring-boot:run
```

Or package it:

```bash
mvn clean package
java -jar target/erp-backend-0.0.1-SNAPSHOT.jar
```

## Config Notes

- JWT secret and upload directory are configured in [`backend/src/main/resources/application.properties`](./backend/src/main/resources/application.properties)
- File uploads are stored in `backend/uploads`
- OAuth2 login support is implemented in code, but you still need provider credentials in Spring config to use Google/GitHub/etc
- Email verification uses `JavaMailSender` when SMTP is configured; otherwise the verification email content is logged
- Change `DB_USERNAME` / `DB_PASSWORD` / `DB_NAME` in Eclipse Run Configuration or directly in `application.properties` if your MySQL setup is different
