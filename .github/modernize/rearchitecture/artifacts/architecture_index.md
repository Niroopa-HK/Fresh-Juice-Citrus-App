# Architecture Index

This index is not the full contract. Do not implement from this file alone; follow the artifact paths below.

## Global artifacts

- `unit_graph.yaml`: entry points, source anchors, dependencies, exported signatures, and shared references.
- `project-structure.md`: deployable modules, layers, domains, and entry points.
- `tech-stack.md`: existing frameworks, versions, runtime configuration, and constraints.
- `data-model.md`: entity fields, relationships, and order invariants.
- `wire_contracts.yaml`: API methods, payloads, errors, auth, and semantic divergence.
- `shared_modules.yaml`: cross-unit clients/configuration and allowed shared fields.
- `cross_unit_state.yaml`: browser and process-local state flows.
- `seams.yaml`: inferred API cut points and frozen-side rules.
- `migration_boundary.yaml`: analysis-only scope; no source rewrite is authorized.

## Implementation Guide

Every implementation unit must read its own `behavior.yaml`, `bindings.yaml`, and `unit_decomposition.yaml`, then filter global artifacts by the unit name. Completion evidence must report artifact paths read, implemented `must_preserve` items, unresolved/deferred contracts, and test/build/runtime evidence.

### Frontend units

- `customer-storefront`: `units/customer-storefront/*`; filter shared/API/state rows by `customer-storefront`.
- `customer-catalog`: `units/customer-catalog/*`; filter product API, customer cart state, and shared client rows.
- `customer-checkout`: `units/customer-checkout/*`; filter order wire contracts and cart state.
- `customer-order-tracking`: `units/customer-order-tracking/*`; filter order lookup contracts.
- `customer-admin-legacy`: `units/customer-admin-legacy/*`; filter auth, catalog, orders, and shared customer client rows.
- `admin-portal-auth`: `units/admin-portal-auth/*`; filter admin token local-storage flow and auth contract.
- `admin-dashboard`: `units/admin-dashboard/*`; filter catalog/order read contracts and admin API client.
- `admin-catalog`: `units/admin-catalog/*`; filter catalog and upload contracts.
- `admin-order-operations`: `units/admin-order-operations/*`; filter order listing/status contracts.

### Backend units

- `backend-auth`: `units/backend-auth/*`; filter authentication contract and token state.
- `backend-catalog`: `units/backend-catalog/*`; filter product/category contracts, interceptor binding, and REST configuration.
- `backend-orders`: `units/backend-orders/*`; filter order contract, transaction behavior, and API seam.
- `backend-cart`: `units/backend-cart/*`; filter cart contract and REST configuration.
- `backend-file-upload`: `units/backend-file-upload/*`; filter multipart contract and upload runtime configuration.

Per-unit decomposition files are candidate evidence only and have `commit: false`; they do not prescribe a target unit count.
