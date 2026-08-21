# StrideX — Premium Footwear Landing Page

A modern, responsive e-commerce style website for **StrideX**, a fictional premium footwear brand.

This project was developed as a **Front-End Technical Assessment** with a focus on clean UI/UX, responsive design, semantic HTML, interactive JavaScript functionality, and professional front-end development practices.

---

## 📌 Project Overview

StrideX is a premium footwear brand concept designed around a clean, modern, minimal, and luxury-inspired visual identity.

The website provides users with an engaging shopping experience, beginning with a premium landing page and continuing through product details, cart functionality, and interactive UI components.

The project was built from scratch without using website builders, templates, Bootstrap, Tailwind CSS, React, or other front-end frameworks.

---

## ✨ Features

### 🏠 Landing Page

- Sticky navigation header
- Responsive navigation menu
- Hero section with premium footwear imagery
- Strong brand-focused typography
- Call-to-action buttons
- Featured footwear collection
- Product cards
- Product categories and pricing
- "Why Choose Us" feature section
- Featured product section
- Customer reviews carousel
- Newsletter subscription form
- Responsive footer
- Back-to-top button

---

### 👟 Product Collection

The collection includes six featured StrideX products:

| Product | Category | Price |
|---|---|---:|
| Velocity X | Running | $179 |
| Urban Flow | Lifestyle | $159 |
| Aero Elite | Training | $189 |
| Motion Pro | Running | $169 |
| Street Flex | Casual | $149 |
| Stride Max | Performance | $199 |

Products are dynamically generated using JavaScript.

Each product card provides:

- Product image
- Product name
- Category
- Price
- Link to the individual product page

---

### 🛍️ Product Details Page

Each product has its own dedicated product page.

The page dynamically displays:

- Product image
- Product name
- Category
- Price
- Product description
- Available sizes
- Quantity selector
- Add to Cart button
- Buy Now button
- Shipping information
- Return information
- Product quality information

Product information is loaded dynamically based on the product selected from the collection.

---

### 🛒 Shopping Cart

StrideX includes a functional shopping cart built with Vanilla JavaScript.

Cart functionality includes:

- Add products to cart
- Select shoe size
- Increase quantity
- Decrease quantity
- Remove products
- Combine identical products with the same size
- Calculate item totals
- Calculate cart subtotal
- Calculate cart total
- Persist cart data using `localStorage`
- Empty cart state
- Continue shopping functionality

Cart data remains available when navigating between pages because it is stored in the browser's local storage.

---

### ⭐ Customer Reviews

The reviews section includes an interactive customer review carousel.

Users can:

- Navigate between reviews
- View customer names
- View customer roles
- Read customer feedback
- Use previous/next controls

The review interface includes smooth transitions and responsive styling.

---

### 📧 Newsletter

The newsletter section allows users to enter their email address and subscribe.

The form includes:

- Empty-field validation
- Email validation
- Success message
- Form reset after successful submission

The newsletter functionality is currently front-end only and does not connect to an external email service.

---

## 🎨 Design

StrideX follows a premium and minimal visual direction.

### Color Palette

| Color | Hex | Usage |
|---|---|---|
| Black | `#171717` | Primary text and dark sections |
| Dark | `#101010` | Dark backgrounds |
| Orange | `#FF6B35` | Primary accent |
| Orange Dark | `#E95C2A` | Hover states |
| Cream | `#F5F5F3` | Main background |
| White | `#FFFFFF` | Cards and light sections |

The orange accent is used to create visual contrast and highlight important interactions such as buttons, links, active navigation states, and product-related actions.

---

## 🔤 Typography

StrideX uses two Google Fonts:

### Manrope

Used primarily for:

- Headings
- Brand logo
- Product names
- Large promotional text

### DM Sans

Used primarily for:

- Navigation
- Body text
- Buttons
- Supporting information
- Labels

This combination provides a modern and clean typography hierarchy.

---

## 💻 Technologies Used

The project was built using:

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Browser Local Storage API

### No Frameworks

The project intentionally does **not** use:

- React
- Next.js
- Vue
- Angular
- Bootstrap
- Tailwind CSS
- jQuery
- Website builders
- Pre-built website templates

The purpose was to demonstrate fundamental front-end development skills using native web technologies.

---
