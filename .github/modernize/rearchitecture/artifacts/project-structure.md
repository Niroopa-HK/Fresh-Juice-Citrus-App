# Project Structure

## Classification

Full-stack monorepo with two independently bundled React frontends and one Spring Boot REST backend.

## Runtime modules

| Module | Runtime entry point | Role |
|---|---|---|
| `frontend/` | `src/main.jsx` → `src/App.jsx` | Customer storefront, menu, cart, checkout, tracking, and legacy embedded admin screen |
| `admin-frontend/` | `src/main.jsx` → `src/App.jsx` | Separate route-based admin portal |
| `backend/` | `FreshJuiceBackendApplication.main` | REST API, authentication, business services, persistence, uploads |

## Backend layers

- `controller/`: six REST controllers under `/api`.
- `service/`: application/business operations and in-memory token registry.
- `repository/`: Spring Data JPA repositories.
- `entity/`: seven persisted JPA entities.
- `dto/`: request/response payload types.
- `config/`: CORS, upload resource mapping, and admin interceptor.
- `src/main/resources/`: H2/MySQL properties, schema, seed data, and templates.

## Frontend layers

- `pages/`: customer and admin screens.
- `components/`: reusable storefront UI and cart/customization controls.
- `context/`: browser-local cart state; separate admin authentication context exists in `admin-frontend`.
- `services/`: HTTP clients with hard-coded `http://localhost:8080/api`.
- `App.jsx`: customer state-machine navigation in `frontend`; nested React Router in `admin-frontend`.

## Functional domains

1. Identity and admin authorization
2. Category/catalog browsing
3. Product administration and image upload
4. Cart and product customization
5. Order creation, delivery/pickup pricing, and tracking
6. Admin dashboard and order-status operations

## Important configuration

- `backend/src/main/resources/application.properties`: default in-memory H2 runtime on port 8080.
- `backend/src/main/resources/application-mysql.properties`: MySQL profile.
- `backend/src/main/java/com/freshjuice/config/WebConfig.java`: CORS, `/api/**` interceptor registration, and `/uploads/**` static mapping.
- `frontend/vite.config.js`, `admin-frontend/vite.config.js`: Vite dev/build configuration.
- `mysql_setup.sql`: repository-level database setup reference.

## Boundary observations

The customer and admin frontends are separate deployable bundles but share the same backend and API base URL. The customer frontend still contains an embedded `AdminPage`, so there are two admin UI implementations; the standalone `admin-frontend` is the route-based portal.
