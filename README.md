# RISHORA – Fashion E-Commerce Website

RISHORA is a responsive fashion e-commerce frontend project built using React, JavaScript, and CSS. It allows users to browse products, search and filter collections, manage a wishlist and shopping cart, and place demo orders.

The project focuses on building a clean user interface, reusable React components, and interactive shopping features.

## Live Demo

- **Live Website:** [https://rishikathallapally.github.io/rishora-fashion-store/](https://rishikathallapally.github.io/rishora-fashion-store/)
- **GitHub Repository:** [https://github.com/rishikathallapally/rishora-fashion-store](https://github.com/rishikathallapally/rishora-fashion-store)

## Features

### Product Browsing

- Browse 45 products across Women, Men, and Accessories categories.
- Search for products by name.
- Filter products by category.
- Sort products using available sorting options.
- View individual product details.
- Select product sizes and quantities.

### Wishlist

- Add products to the wishlist.
- Remove products from the wishlist.
- Save wishlist items using localStorage.

### Shopping Cart

- Add products to the cart.
- Update product quantities.
- Remove products from the cart.
- View subtotal, shipping charges, and total price.
- Keep cart items saved after refreshing the page.

### Checkout and Order History

- Enter customer details through a checkout form.
- Validate form inputs before placing an order.
- View an order summary.
- Save demo orders in localStorage.
- View previously placed orders on the Order History page.

### Other Pages

- Home page with featured collections and products.
- About page.
- Contact page with form validation.
- Custom 404 page for invalid routes.

### Responsive Design

- Layouts for mobile, tablet, and desktop screens.
- Responsive product grids and navigation.
- Consistent styling across different pages.

## Technologies Used

| Technology | How I Used It |
|---|---|
| HTML5 | Structured the application using semantic elements |
| CSS3 | Designed layouts, styling, and responsive pages |
| JavaScript | Implemented search, filtering, cart calculations, and interactions |
| React | Built reusable components and managed UI state |
| React Router | Created navigation between pages |
| Lucide React | Added interface icons |
| localStorage | Saved cart, wishlist, and order information in the browser |
| Vite | Set up the development environment and production build |
| Git & GitHub | Managed and hosted the project source code |
| GitHub Pages | Deployed the website |

## Project Structure

```text
rishora-fashion-store/
│
├── public/
│   └── images/                  # Product and website images
│
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── AnnouncementBar.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── FeaturedCollections.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── WishlistButton.jsx
│   │   └── Footer.jsx
│   │
│   ├── data/
│   │   └── products.js          # Product information
│   │
│   ├── pages/                   # Application pages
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
│   ├── utils/                   # Shared helper functions
│   │   ├── imagePath.js
│   │   ├── shipping.js
│   │   └── storage.js
│   │
│   ├── App.jsx                  # Application routes and layout
│   ├── App.css                  # Application-level styling
│   ├── main.jsx                 # React application entry point
│   └── index.css                # Global styles
│
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

Each component and page has its own CSS file for styling.

## Getting Started

To run this project on your local machine:

**1. Clone the repository**

```bash
git clone https://github.com/rishikathallapally/rishora-fashion-store.git
```

**2. Open the project folder**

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

Open the local URL displayed in the terminal.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Checks the code using ESLint |
| `npm run preview` | Previews the production build |
| `npm run deploy` | Deploys the project to GitHub Pages |

## Data Storage

This project uses the browser's localStorage to save:

- Wishlist items.
- Shopping cart items.
- Previously placed orders.
- Contact form messages.

The saved information remains available in the same browser after refreshing the page.

**Note:** RISHORA is a frontend demonstration project. It does not use a backend, process real payments, or create actual shipping orders. Checkout and contact form submissions are demo features, and their data is stored locally in the browser.

## What I Learned

While building this project, I practised:

- Creating reusable components with React.
- Using React Hooks to manage component state.
- Improving accessibility with semantic HTML and ARIA attributes.
- Creating reusable utility functions for shared application logic.
- Handling user interactions with JavaScript.
- Working with React Router for page navigation.
- Using localStorage to preserve application data.
- Validating forms and handling user input.
- Building responsive layouts with CSS.
- Organizing code into components, pages, and utility files.
- Running lint checks and creating production builds.
- Deploying a React application using GitHub Pages.

## Developer

**Rishika Thallapally**

Aspiring Frontend Developer

**Technologies:** HTML5 | CSS3 | JavaScript | React | React Router | Vite | Git & GitHub