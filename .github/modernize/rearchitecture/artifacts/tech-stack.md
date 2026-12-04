# Technology Stack

## Languages and runtimes

- Java 17, Spring Boot 3.3.4, Maven wrapper.
- JavaScript/JSX with React 19 and Vite 8.
- Node/npm required by both frontend packages.
- H2 runtime database by default; MySQL 8-compatible profile is included.

## Backend dependencies

From `backend/pom.xml`:

- `spring-boot-starter-web`
- `spring-boot-starter-data-jpa`
- `spring-boot-starter-validation`
- MySQL Connector/J (runtime)
- H2 (runtime)
- `spring-boot-starter-test` (test)

## Frontend dependencies

- Customer `frontend/`: `react`, `react-dom`, `lucide-react`; Vite, React plugin, and Oxlint.
- Admin `admin-frontend/`: `react`, `react-dom`, `react-router-dom`, `axios`, `lucide-react`; Vite and React plugin.

## Existing framework conventions

- Spring component scanning discovers `@RestController`, `@Service`, `@Repository`, `@Component`, and `@Configuration` classes.
- Spring Data derives repository queries from method names.
- JPA entities serialize directly from controllers; DTOs are used for several write requests.
- Customer navigation is an in-memory `activePage` state machine, not URL routing.
- Admin navigation uses `react-router-dom` with `ProtectedRoute` and nested `/admin/*` routes.
- Customer cart and admin session are persisted in browser `localStorage`.

## Runtime configuration

- Backend default: port `8080`, H2 database `fresh_juice_db`, SQL schema/data initialization enabled.
- MySQL profile: database `fresh_juice_db`, port `8080`, profile activation documented in the properties file.
- Frontends call `http://localhost:8080/api` directly.
- Uploads are stored in a process-relative `uploads/` directory and served as `/uploads/**`.

## Existing constraints

- Admin tokens are process-memory `ConcurrentHashMap` entries, so they are lost on backend restart and are not shared across instances.
- Passwords are compared directly in `UserService`; no password hashing library is configured.
- The database schema is initialized from SQL while Hibernate DDL generation is disabled.
