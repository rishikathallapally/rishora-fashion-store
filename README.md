# 🛍️ RISHORA — Fashion E-Commerce Website

A modern, responsive fashion e-commerce website built with **React, JavaScript, and CSS**. RISHORA delivers a seamless online shopping experience with product discovery, category filtering, wishlists, cart management, checkout, and order history.

## 🔗 Project Links

- 🌐 **Live Website:** [Visit RISHORA](https://rishikathallapally.github.io/rishora-fashion-store/)
- 📁 **GitHub Repository:** [View Source Code](https://github.com/rishikathallapally/rishora-fashion-store)
- 👩‍💻 **GitHub Profile:** [Rishika Thallapally](https://github.com/rishikathallapally)

---

## ✨ Project Overview

RISHORA is a frontend fashion e-commerce application inspired by modern online boutique stores. It features a minimal aesthetic, warm neutral color palette, elegant typography, and a responsive layout designed for desktop, tablet, and mobile devices.

Users can explore fashion collections, search and filter products, manage wishlists and shopping carts, complete a demo checkout, and view their previously placed orders.

## 🚀 Features

### 🏠 Home Page
- Modern hero section with a fashion-focused design.
- Featured product collections.
- Clear navigation and shopping calls to action.

### 🛍️ Product Browsing
- 45 products across Women, Men, and Accessories collections.
- Dedicated shop page with category filtering.
- Product search functionality.
- Product sorting options.
- Individual product detail pages.
- Product size selection and quantity controls.

### ❤️ Wishlist
- Add and remove products from the wishlist.
- Save wishlist items using browser localStorage.
- Dedicated wishlist page to view saved products.

### 🛒 Shopping Cart
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove individual products.
- Automatic price and total calculations.
- Persistent cart data using localStorage.

### 💳 Checkout
- Dedicated checkout page.
- Customer information form.
- Form validation.
- Order summary with pricing details.
- Demo order placement functionality.

### 📦 Order History
- View previously placed orders.
- Display order IDs and order dates.
- View customer and purchased product information.
- Display product images, sizes, quantities, and order totals.
- Retrieve saved orders from localStorage.

### 📱 Responsive Design
- Responsive layouts for mobile, tablet, and desktop.
- Consistent shopping experience across different screen sizes.
- Flexible layouts and optimized product grids.

### 📄 Additional Pages
- About page.
- Contact page with form validation.
- Custom 404 Not Found page.
- Client-side navigation using React Router.

---

## 🧰 Technologies Used

| Technology | Purpose |
|---|---|
| React | Building reusable UI components |
| JavaScript (ES6+) | Application logic and interactivity |
| HTML5 | Semantic page structure |
| CSS3 | Styling, layouts, and responsive design |
| React Router | Client-side navigation |
| Lucide React | Interface icons |
| localStorage | Persisting cart, wishlist, and order data |
| Vite | Development server and production build |
| ESLint | Code quality and linting |
| Git & GitHub | Version control and source code management |
| GitHub Pages | Website deployment |

---

## 📂 Project Structure

```text
rishora-fashion-store/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ...
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── OrderHistory.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/rishikathallapally/rishora-fashion-store.git
```

**2. Navigate to the project directory**

```bash
cd rishora-fashion-store
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |
| `npm run deploy` | Builds and deploys the application to GitHub Pages |

---

## 💾 Data Storage

RISHORA uses the browser's **localStorage** to persist:

- Shopping cart items.
- Wishlist products.
- Previously placed orders.

This allows shopping data to remain available after refreshing the page in the same browser.

**Note:** RISHORA is a frontend demonstration project. Checkout does not process real payments or create actual shipping orders. Data is stored locally in the browser and is not synchronized across devices.

---

## 🌐 Deployment

The application is deployed using **GitHub Pages**.

The deployment configuration includes a fallback page to support refreshing nested React Router routes directly.

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building reusable and maintainable React components.
- Managing application state using React Hooks.
- Implementing client-side routing with React Router.
- Working with browser localStorage.
- Developing interactive e-commerce functionalities.
- Handling forms and user input validation.
- Creating responsive layouts using CSS.
- Organizing a multi-page React application.
- Running ESLint checks and production builds.
- Deploying a React application using GitHub Pages.

---

## 👩‍💻 Developer

**Rishika Thallapally**

Aspiring Frontend Developer

**Technical Skills:** HTML5 | CSS3 | JavaScript | React

---

⭐ If you find this project interesting, feel free to explore the live website and source code!