# 🛒 ShopZoro — E-Commerce Store

A fully responsive, modern e-commerce web application built with **React.js**. It fetches real product data from the [FakeStore API](https://fakestoreapi.com), supports cart management, product filtering, search, and displays all prices in **Indian Rupees (₹)**.

---

## 🚀 Live Demo

> Run locally with `npm start` → [http://localhost:3000](http://localhost:3000)

---

## 📸 Pages & Features

### 🏠 Home Page
- Animated hero section with floating cards and feature strip
- Shop by Category section (Electronics, Men's Fashion, Women's Fashion, Jewellery)
- Featured Products grid (top-rated products with rating ≥ 4.5)
- CTA banner with free shipping info

### 🛍️ Products Page
- Displays all products fetched from FakeStore API
- **Search** products by name in real-time
- **Filter** by category
- **Sort** by price (low to high, high to low) and rating
- URL sync — filters are reflected in the browser URL

### 📦 Product Detail Page
- Full product image, title, description, rating
- Quantity selector
- Add to Cart with animated feedback
- Subtotal preview for multiple quantities
- Related products section

### 🛒 Cart Page
- Add, remove, and update item quantities
- Order Summary with:
  - Subtotal
  - Shipping (FREE above ₹4,150)
  - Tax (8%)
  - Total — all in ₹ (Indian Rupees)
- Free shipping progress hint
- Checkout with toast notification

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React.js 19 | UI library |
| React Router DOM v7 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling |
| Framer Motion | Animations & transitions |
| React Hot Toast | Toast notifications |
| React Icons | Icon library |
| FakeStore API | Product data source |
| Context API | Global cart state management |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Sticky navbar with search & cart icon
│   ├── Footer.js          # Footer with links
│   ├── HeroSection.js     # Animated landing hero
│   ├── ProductCard.js     # Reusable product card
│   ├── CartItem.js        # Cart item row with quantity controls
│   ├── CategoryFilter.js  # Category filter buttons
│   ├── SearchBar.js       # Search input
│   ├── SortDropdown.js    # Sort options dropdown
│   ├── QuantitySelector.js# Increment/decrement quantity
│   └── Skeleton.js        # Loading skeleton placeholders
├── pages/
│   ├── HomePage.js        # Landing page
│   ├── ProductsPage.js    # All products with filters
│   ├── ProductDetailPage.js # Single product view
│   └── CartPage.js        # Cart & order summary
├── context/
│   └── CartContext.js     # Global cart state (Context API)
├── hooks/
│   └── useFetch.js        # Custom hook for API calls
├── services/
│   └── api.js             # FakeStore API functions
├── utils/
│   └── helpers.js         # formatPrice (USD→INR), sort, filter utils
├── App.js                 # Routes setup
└── index.css              # Tailwind + global styles (Inter font)
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js >= 16
- npm >= 8

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/ecommerce-store.git

# Navigate into the project
cd ecommerce-store

# Install dependencies
npm install

# Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 💰 Currency

All prices are displayed in **Indian Rupees (₹)** using a USD → INR conversion rate of **₹83 per $1**, formatted with the `en-IN` locale.

---

## 🎨 Design Highlights

- **Font:** Inter (Google Fonts) — weights 300–800
- **Color System:** Custom Tailwind palette with `primary` (blue) and `accent` (orange) tokens
- **Animations:** Page entry animations, floating cards, hover effects via Framer Motion
- **Responsive:** Mobile-first design, works on all screen sizes
- **UX:** Skeleton loaders, toast notifications, empty states, 404 page

---

## 📦 Key Dependencies

```json
"react": "^19.2.6",
"react-router-dom": "^7.16.0",
"tailwindcss": "^3.4.19",
"framer-motion": "^12.40.0",
"react-hot-toast": "^2.6.0",
"react-icons": "^5.6.0"
```

---

## 👨‍💻 Author

**Pugazhmani**
- Built as a frontend portfolio project demonstrating React best practices, component architecture, state management, and responsive UI design.

---

> ⭐ If you found this project helpful, consider giving it a star on GitHub!
