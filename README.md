# ShopEase — Full-Stack E-Commerce Web Application

A full-stack e-commerce marketplace built with **React**, **Vite**, **Tailwind CSS**, **Express**, and **MongoDB**. ShopEase supports user authentication, product search and category filtering, persistent shopping carts, checkout, and order history.

---

## Features

- **User Authentication & Sessions**: Sign up, log in, and log out using `bcrypt` password hashing and `express-session` cookie-based sessions.
- **Product Catalog & Discovery**: Browse products fetched from MongoDB, filter by category (`All`, `Electronics`, `Fashion`, `Home & Kitchen`, `Beauty`, `Sports`), and search in real time by product name.
- **Product Details View**: Inspect product images, descriptions, condition badges (`New`, `Used`, `Refurbished`), stock availability, seller details, and select quantities before adding to cart.
- **Persistent Shopping Cart**: Add products to a user-specific MongoDB cart, increment/decrement quantities with stock validation, remove items, and view live order summaries.
- **Checkout & Order History**: Place orders with delivery address and payment method selection (`COD` or `Online` placeholder), automatically clearing the cart upon order confirmation, and view past purchases in **My Profile**.

---

## Tech Stack

### Frontend
- **React 19** (`react`, `react-dom`)
- **React Router DOM 7** (`react-router-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS 4** (`tailwindcss`, `@tailwindcss/vite`)

### Backend
- **Node.js & Express 4** (`express`, `cors`)
- **MongoDB & Mongoose 9** (`mongoose`)
- **Authentication & Sessions** (`bcrypt`, `express-session`)

---

## Project Structure

```text
Ecommerse-react/
├── backend/
│   ├── models/
│   │   ├── Cart.js          # Cart schema (customer + product items)
│   │   ├── Order.js         # Order schema (items, total, address, payment status)
│   │   ├── Product.js       # Product schema (details, price, stock, condition, author)
│   │   └── User.js          # User schema (name, unique email, hashed password)
│   └── server.js            # Express server, MongoDB connection, and REST API routes
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── Buy.jsx          # Checkout modal for delivery address and payment method
│   │   ├── Cart.jsx         # Shopping cart view and order summary
│   │   ├── Category.jsx     # Category filter cards
│   │   ├── Footer.jsx       # Storefront footer
│   │   ├── Navbar.jsx       # Sticky top navigation with search, profile, cart, order
│   │   ├── Product.jsx      # Responsive product grid
│   │   ├── Profile.jsx      # User account info and purchased order history
│   │   └── productcard.jsx  # Detailed product view with quantity controls
│   ├── App.jsx              # Client-side route definitions
│   ├── Dashboard.jsx        # Main storefront container
│   ├── Login.jsx            # Login page
│   ├── Sell.jsx             # Product listing form
│   ├── Signup.jsx           # Registration page
│   ├── index.css            # Tailwind CSS entry
│   └── main.jsx             # React root entry
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## Prerequisites

- **Node.js** (v18 or higher recommended) and **npm**
- **MongoDB** running locally on `mongodb://127.0.0.1:27017`

---

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/HarshSingla-nitc/Ecommerse-react.git
   cd Ecommerse-react
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start MongoDB**

   Make sure your local MongoDB instance is running on `mongodb://127.0.0.1:27017` (the backend connects to `mongodb://127.0.0.1:27017/expense` in `backend/server.js`).

4. **Start the backend server**

   ```bash
   node backend/server.js
   ```

   The Express API server runs on `http://localhost:5000`.

5. **Start the frontend development server**

   In a separate terminal:

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173` in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/signup` | Register a new user account |
| `POST` | `/api/login` | Log in and initialize a session cookie |
| `POST` | `/api/logout` | Destroy the active session |
| `GET` | `/api/auth/status` | Check whether the user is currently logged in |
| `GET` | `/api/auth/me` | Get the authenticated user's profile |
| `GET` | `/api/product` | Retrieve all listed products |
| `GET` | `/api/cart` | Retrieve the logged-in user's cart |
| `POST` | `/api/cart` | Add a product to the cart |
| `PUT` | `/api/cart/:productId` | Update the quantity of a cart item |
| `DELETE` | `/api/cart/:productId` | Remove an item from the cart |
| `POST` | `/api/order` | Place an order and clear the cart |
| `GET` | `/api/order` | Retrieve the logged-in user's order history |

---

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build the frontend for production into `dist/`
- `npm run lint` — Run ESLint across the project
- `npm run preview` — Preview the production build locally

---

## Notes

- CORS in `backend/server.js` is configured for `http://localhost:5173` with `credentials: true`.
- A seller product form UI is available at `/sell` (`src/Sell.jsx`), while the `POST /api/product` endpoint in `backend/server.js` is currently commented out.
