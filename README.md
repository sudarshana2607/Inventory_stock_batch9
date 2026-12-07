# StockRoom – Inventory Management System

## Project Overview

StockRoom is a React-based Inventory Management System built using React and Vite. It helps users manage products, product categories, suppliers, and stock movements through a simple dashboard.

The application saves products, categories, suppliers, and stock movement history in the browser's local storage. This keeps changes across page refreshes on the same browser and device; it does not use a backend or synchronize data between devices.

## Features

- Dashboard with product count, available stock, low-stock alerts, out-of-stock items, inventory value, and recent stock movements.
- Product management: add, view, edit, delete, search, filter, and sort products.
- Stock controls: increase or decrease product quantities.
- Category management: add, rename, and delete categories.
- Supplier management: add, edit, search, and remove suppliers, with supplier-specific stock receipt history.
- Stock movement history: record stock received and dispatched, including supplier, quantity, date, time, and reason.
- Form validation and user notifications.
- Responsive sidebar navigation.

## Technologies Used

- React 18
- JavaScript (ES6+)
- React Router DOM 6
- Vite
- CSS
- Lucide React icons

## Installation and Setup

### Prerequisites

- Node.js 18 or later
- npm

### Run the project

1. Open the project folder in VS Code.
2. Open the terminal in the folder containing `package.json`.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
├── components/
│   ├── Icon.jsx
│   ├── Navbar.jsx
│   └── ProductForm.jsx
├── data/
│   └── initialProducts.js
├── pages/
│   ├── About.jsx
│   ├── Categories.jsx
│   ├── Contact.jsx
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── StockMovements.jsx
│   └── Suppliers.jsx
├── App.jsx
├── index.css
└── main.jsx
```

- `main.jsx`: Entry point; renders the application inside `BrowserRouter`.
- `App.jsx`: Holds shared application state, update functions, notifications, and route definitions.
- `components/`: Reusable UI components such as the navigation bar and product form.
- `pages/`: Individual screens of the application.
- `data/initialProducts.js`: Starter products, suppliers, categories, and the low-stock threshold.
- `index.css`: Application styling and responsive layout.

## Concepts Used in the Project

### 1. React Components

The application is divided into reusable components and page components. For example, `Navbar`, `ProductForm`, `Home`, and `Products` each handle a part of the interface.

### 2. Props

Props pass data and functions from a parent component to a child component.

Examples:
- `App.jsx` passes `products`, `categories`, and callback functions to page components.
- `Products.jsx` passes product details and form callbacks to `ProductForm`.

### 3. State Management with `useState`

`useState` stores information that can change while the application is running.

In `App.jsx`, state is used for:
- Products
- Categories
- Suppliers
- Stock movements
- Toast notifications
- Sidebar collapsed state

Page components also use state for form values, search text, filters, and modal visibility.

### 4. `useEffect`

`useEffect` runs side effects after rendering.

In `App.jsx`, it:
- Sets the browser document title.
- Automatically dismisses toast notifications after a short delay and clears the timeout when needed.

### 5. `useMemo`

`useMemo` memoizes calculated values until their dependencies change.

It is used in the product and supplier pages to calculate filtered or sorted lists based on search and filter values.

### 6. React Router

The project uses `BrowserRouter`, `Routes`, `Route`, `NavLink`, and `Link` from `react-router-dom`.

- `BrowserRouter` enables browser-based routing.
- `Routes` groups route definitions.
- `Route` connects a URL path to a page component.
- `NavLink` provides navigation links with an active state.
- `Link` navigates between pages without a full page reload.

Routes configured in `App.jsx`:

| Path | Page |
|---|---|
| `/` | Dashboard |
| `/products` | Products |
| `/categories` | Categories |
| `/movements` | Stock movements |
| `/suppliers` | Suppliers |
| `/about` | About |
| `/contact` | Contact |

### 7. CRUD Operations

CRUD means Create, Read, Update, and Delete.

| Operation | Meaning | Project example |
|---|---|---|
| Create | Add new data | Add a product, category, or supplier |
| Read | Display existing data | Display products, suppliers, and dashboard information |
| Update | Modify existing data | Edit product details, supplier details, or rename a category |
| Delete | Remove data | Delete a product, category, or supplier |

These operations update React state. They are not database operations because the project has no backend or database connection.

### 8. Increment and Decrement Functionality

The Products page has plus and minus buttons to adjust stock.

- The plus button calls `onStockChange(product.id, 1)`.
- The minus button calls `onStockChange(product.id, -1)`.

The `changeStock` function in `App.jsx` adds the supplied difference to the current quantity.

**Important distinction:** The project implements increment and decrement functionality, but it does not directly use the JavaScript `++` or `--` operators for these buttons. It uses `product.quantity + difference`.

The function also prevents the stock quantity from becoming negative and records the adjustment in stock movement history.

### 9. JavaScript Array Methods

The project uses array methods to work with inventory data:

- `map()`: Update items and render lists.
- `filter()`: Search, filter, and remove items.
- `find()`: Find a product or supplier by ID.
- `reduce()`: Calculate total stock and inventory value.
- `some()`: Check whether products use a category or supplier.
- `sort()`: Sort products by name, price, or quantity.
- `slice()`: Get a limited number of recent records.

### 10. Event Handling

The project handles user actions with React events:

- `onClick`: Button clicks, such as adding or deleting a product.
- `onChange`: Input and select field changes.
- `onSubmit`: Form submissions.

### 11. Conditional Rendering

The application displays different content depending on state and data.

Examples:
- Show an add-product form when the form is opened.
- Show an empty state when no products match the filters.
- Display low-stock or out-of-stock labels based on quantity.
- Show edit or add labels depending on whether a record is being edited.

### 12. Form Handling and Validation

Product, category, and supplier forms use controlled inputs and React state.

Examples of validation:
- Product name cannot be empty.
- Price must be a valid non-negative number.
- Quantity must be a non-negative whole number.
- Category names cannot be empty or duplicated.
- Supplier name and email are required.

### 13. State Updates and the Spread Operator

The project uses the spread operator (`...`) to preserve existing object properties while changing selected values.

For example:

```jsx
{ ...product, quantity: nextQuantity }
```

This creates a new product object with the previous properties and the updated quantity. This supports React's immutable state update pattern.

## Stock Rules

- The low-stock threshold is `5`, defined by `LOW_STOCK_LIMIT` in `initialProducts.js`.
- A product with quantity from 1 to 5 is considered low stock.
- A product with quantity 0 is out of stock.
- Stock cannot be reduced below 0.
- Stock adjustments are recorded with a type, quantity, timestamp, and reason.

## Data Storage Limitation

The current version uses React state and initial sample data. It does not connect to an API, backend, or database, and it does not persist changes in local storage. Therefore, changes made during a session reset after a full page refresh.

## Summary

StockRoom demonstrates React components, props, hooks, state management, React Router, CRUD functionality, stock increment/decrement controls, JavaScript array methods, event handling, conditional rendering, and form validation in a single inventory management application.

