# Data Model

## Entities and tables

| Entity | Table | Important fields |
|---|---|---|
| `User` | `users` | `id`, `name`, `email`, `phone`, `password`, `role`, `createdAt` |
| `Category` | `categories` | `id`, `name`, `description`, `imageUrl`, `displayOrder`, `isActive`, `createdAt` |
| `Product` | `products` | `id`, `category`, `name`, `description`, `price`, `imageUrl`, availability/customization/popular/bestseller flags |
| `Address` | `addresses` | optional `user`, customer contact, street/city/postal code, notes |
| `Order` | `orders` | order number, optional user/address, customer snapshot, order type, delivery text/fee, totals, status, payment, timestamps |
| `OrderItem` | `order_items` | order/product references, product-name snapshot, price, quantity, size, sugar, ice, subtotal |
| `CartItem` | `cart_items` | session id, optional user, product, quantity, size, sugar, ice, created timestamp |

## Relationships

- `Category` 1→many `Product`; product category is required and database cascade deletes products.
- `Product` 1→many `OrderItem`; product reference is eager and database cascade deletes order items when a product is deleted.
- `Order` 1→many `OrderItem`; eager, cascade-all, orphan removal.
- `User` 1→many conceptually to `Order`, `Address`, and `CartItem`; the entity side is represented by nullable many-to-one references.
- `Address` may belong to a `User`; `Order` may reference one address.
- `CartItem` references one product and is grouped by a free-form `sessionId`.

## Order invariants observed in code

- New orders start at `NEW`.
- `DELIVERY` creates an address record and adds a backend flat delivery fee of `20.00`.
- `STORE_PICKUP` sets delivery fee to zero and delivery text to `Store Pickup`.
- Item pricing uses base price, `+20.00` for Large, and `-10.00` for Small only when base price is greater than `30.00`.
- Order total is item subtotals plus backend delivery fee.
- Order item stores product name and effective price as snapshots.

## Database initialization

`schema.sql` creates seven tables and indexes. `data.sql` seeds initial records. Default execution uses H2 in MySQL compatibility mode; the MySQL profile uses the same scripts.
