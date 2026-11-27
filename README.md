# RISHORA — Fashion E-Commerce Website
A modern, responsive fashion e-commerce website built with React. RISHORA offers a clean shopping experience with product browsing, category filtering, wishlists, cart management, and a demo checkout flow.

## Project Overview
**RISHORA** is a frontend e-commerce project inspired by modern fashion boutique websites. It features a minimal design, warm neutral colors, elegant typography, and a responsive layout designed to work across desktop, tablet, and mobile devices.
The project was built to practise React development, component-based architecture, state management, routing, and responsive UI development.

## Features
### Shopping Experience
- Browse a catalogue of 45 fashion products.
- Explore Women, Men, and Accessories categories.
- Search for products by name.
- Filter products by category.
- Sort products.
- View individual product details.
- Select clothing sizes and product quantities.

### Wishlist
- Add products to your wishlist.
- Remove products from your wishlist.
- Keep wishlist items saved using browser local storage.

### Shopping Cart
- Add products to the cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- View item counts and automatically calculated totals.
- Preserve cart items after refreshing the page.

### Checkout
- Enter customer and delivery information.
- Validate required form fields.
- Review the order summary.
- Save demo order information in browser local storage.

### Additional Features
- Responsive navigation and mobile menu.
- Dedicated About and Contact pages.
- Contact form validation.
- Custom 404 error page.
- Responsive layouts for mobile, tablet, and desktop.
- Accessible form labels, button names, and keyboard focus styles.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| JavaScript | Application functionality |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| React Router | Client-side navigation |
| Lucide React | Icons |
| Vite | Development server and build tool |
| Local Storage | Saving cart, wishlist, and demo orders |
| Git & GitHub | Version control and source code management |

## Getting Started
Follow these steps to run the project locally.

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder
```bash
cd rishora-fashion-store
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start the development server
```bash
npm run dev
```

Open the local URL displayed in your terminal to view the website.

## Available Scripts
| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code using ESLint |

## Project Structure
```text
rishora-fashion-store/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── AnnouncementBar.jsx
│   │   ├── FeaturedCollections.jsx
│   │   ├── FeaturedProducts.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   └── WishlistButton.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Shop.jsx
│   │   └── Wishlist.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Demo and Project Links
- **Live Website:** [click here](https://rishikathallapally.github.io/rishora-fashion-store/).
- **GitHub Repository:** [click Here](https://github.com/rishikathallapally/rishora-fashion-store).

## Important Note
RISHORA is a frontend demonstration project. It does not currently include a backend, database, real payment gateway, or actual order processing.
Cart items, wishlist items, and demo order information are stored in the browser using Local Storage. The contact form does not send real emails.

## What I Learned
Through this project, I practised:
- Building reusable React components.
- Managing state with React Hooks.
- Implementing client-side routing.
- Working with arrays and objects in JavaScript.
- Using browser Local Storage.
- Creating responsive layouts with CSS.
- Implementing search, filtering, and sorting.
- Validating forms and handling user input.
- Debugging and testing frontend functionality.
- Using Git and GitHub for version control.

---

**Built with React, JavaScript, and CSS.**

*RISHORA — Style that speaks for you.*
