# ShopZone - eCommerce Frontend

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Full eCommerce SPA with React Router for multi-page navigation
- Pages: Home, Login, Register, Products, Product Details, Cart, Checkout, Orders
- localStorage data persistence for users, currentUser, cart, orders
- Product catalog with 20+ mock products across Men, Women, Electronics categories
- Auth: register, login, logout with localStorage validation
- Cart: add/remove/update quantity, persistent across sessions
- Checkout: address form + UPI QR code payment simulation
- Orders history page
- Real-time search filtering
- Toast notifications
- Responsive design (mobile + desktop)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Set up React Router with routes for all pages
2. Create localStorage utility module (users, cart, orders, currentUser)
3. Create product data module with 20+ mock products (Men, Women, Electronics)
4. Implement auth pages: Login, Register with validation
5. Build Home page with navbar, category section, featured products grid
6. Build Products page with search bar and category filter
7. Build Product Details page with quantity selector
8. Build Cart page with quantity controls, remove, total
9. Build Checkout page with address form + UPI QR simulation
10. Build Orders page with order history
11. Shared Navbar component with cart count badge and auth state
12. Toast notification system
13. Responsive CSS with Tailwind
