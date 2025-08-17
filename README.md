# Two Good Company UI Implementation

This project is a **frontend-only implementation** of a webpage design shared by the **BRIK Community** as part of a UI replication challenge.

The design was provided as a **PDF**, along with image assets. The goal was to recreate the layout **as accurately as possible** using **React and CSS**, without using any design frameworks like Tailwind, Vite, or external UI kits.

---

## 🧾 Project Description

> Replicate the provided PDF design using React and plain CSS  
> 📎 Assets and design reference were supplied by the BRIK team  
> 🛠 Focus on layout accuracy, spacing, typography, and responsiveness

---

## 🧰 Technology Stack

- **React (Create React App)**
- **Styled-components** (for scoped CSS)
- **CSS3** – no Tailwind, no UI libraries
- **Lucide-react** – for minimal SVG icons

---

## 🏗️ Architecture Overview

The application follows a **modular component-based architecture** with the following structure:

### Core Components
- **MainApplication** - Main app container and routing
- **NavigationBar** - Header with navigation menu and branding
- **MainBanner** - Hero section with video background and product cards
- **CompanyVision** - Mission statement and company values
- **ItemDisplay** - Product grid showcasing company offerings
- **CustomerReview** - Testimonial section with call-to-action
- **SocialEffect** - Impact section highlighting company mission
- **BottomSection** - Footer with links and company information

### Design Patterns
- **Utility Functions** - Data generation and content management
- **Styled Components** - Scoped CSS with semantic naming
- **Responsive Design** - Mobile-first approach with breakpoints
- **Component Composition** - Reusable UI elements

---

## ✨ Key Features

- **Fully responsive layout** with mobile-first design
- **Exact spacing, font sizing, and component hierarchy** matching the original design
- **Interactive elements** including hover states and overlay buttons
- **Modular component structure** for maintainability
- **Dynamic content rendering** using utility functions
- **Semantic HTML structure** for accessibility

---

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Desktop:** ≥ 768px

All components are designed to work seamlessly across different screen sizes with appropriate layout adjustments.

---

## 🎨 Styling Approach

- **Styled-components** for component-scoped CSS
- **CSS Grid and Flexbox** for modern layout techniques
- **Custom media queries** for responsive behavior
- **Typography system** using Google Fonts (Poppins, Roboto, Quicksand)
- **Color palette** matching the original design specifications
