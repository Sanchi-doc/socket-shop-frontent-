# Nuvio

Nuvio is a React-based online marketplace demo for browsing clothing, accessories and electronics. It includes product search and details, a persistent shopping cart, and account registration and sign-in.

> This is a portfolio project. Checkout and real payment processing are not implemented.

## Features

- Browse categories and popular products.
- Search the catalog and view product details.
- Add products to a cart; cart contents are persisted in the browser.
- Register, sign in, and manage account details.
- Responsive interface built with styled-components.

## Tech stack

- React 19 and Vite 8
- React Router
- Redux Toolkit, RTK Query and Redux Persist
- styled-components

Product listings are loaded from [DummyJSON](https://dummyjson.com/). Authentication, account data, and category metadata use a separate backend service.

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- npm
- The Nuvio backend running at `http://localhost:4001`

### Install and run

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal when the server starts.

### Other commands

```bash
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Backend

The frontend currently expects the backend at `http://localhost:4001`. This URL is configured directly in the source code; there is no environment-variable configuration yet.

The frontend calls these backend endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account |
| `POST` | `/api/auth/login` | Sign in |
| `POST` | `/api/auth/logout` | Sign out |
| `GET` | `/api/auth/refresh` | Restore the current session |
| `GET` | `/api/products/categories` | Load marketplace categories |
| `GET` | `/api/user/info` | Load account details |
| `PATCH` | `/api/user/info/update` | Update account details |

Authenticated requests send the session token in the `Authorization: Bearer <token>` header. The backend must allow requests from the frontend's local development origin.

## Project structure

```text
src/
├── components/   # Shared UI components
├── hooks/        # Reusable React hooks
├── pages/        # Marketplace pages and routes
├── redux/        # Store, authentication, and API logic
└── utils/        # Shared utilities and theme
```

## Notes

- The cart and authentication token are persisted in browser storage.
- Product data is provided by DummyJSON; authentication and user data require the separate backend.
- The checkout button is a placeholder and does not create orders or process payments.
