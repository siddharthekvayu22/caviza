# Caviza Store - Modern E-commerce Website

A premium, modern, and fully responsive e-commerce store built with React, Vite, and Tailwind CSS. Features an attractive UI with smooth animations, dark/light theme support, and comprehensive shopping functionality.

## 🌟 Features

### Core Pages
- **Home** - Engaging hero section with featured products, best sellers, and CTAs
- **Products** - Interactive product catalog with filtering, sorting, and search
- **Product Detail** - Detailed product pages with images, reviews, and specifications
- **Cart** - Shopping cart with quantity management and price calculations
- **Checkout** - Secure checkout process with multiple payment options
- **About** - Company story, values, and mission
- **Contact** - Contact form with multiple communication channels
- **FAQ** - Searchable, categorized frequently asked questions

### Key Features
- 🛒 **Shopping Cart** - Full cart functionality with persistent storage
- 💳 **Checkout Process** - Secure multi-step checkout with payment options
- 🔍 **Product Search & Filter** - Advanced filtering by category, price, and ratings
- ⭐ **Product Reviews** - Rating system and customer reviews
- 📱 **Fully Responsive** - Optimized for all devices and screen sizes
- 🌓 **Dark/Light Theme** - Seamless theme switching with persistent preferences
- ⚡ **Fast Performance** - Built with Vite for lightning-fast load times
- 🎭 **Smooth Animations** - Engaging transitions and micro-interactions
- 🎯 **SEO Friendly** - Semantic HTML and optimized structure
- ♿ **Accessible** - WCAG compliant with keyboard navigation

## 🚀 Tech Stack

- **React 19** - Latest React with modern hooks
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Lucide React** - Beautiful icon library
- **React Hot Toast** - Elegant notifications
- **Context API** - State management for cart and theme

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

### Color Palette
- **Primary** - Teal (#0d9488) - Trust, professionalism
- **Secondary** - Purple (#9333ea) - Creativity, innovation
- **Background** - Dynamic based on theme
- **Accent Colors** - Complementary gradients

### Typography
- **Font Family** - Inter (system fallback)
- **Headings** - Bold, gradient text for emphasis
- **Body** - Readable, accessible sizing

### Components
- Reusable UI components in `src/components/ui/`
- Consistent styling with Tailwind utilities
- Variant support for different states

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.jsx
│   │   └── Card.jsx
│   ├── BookingModal.jsx
│   ├── LoadingSpinner.jsx
│   └── ScrollToTop.jsx
├── context/
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── layout/
│   ├── Layout.jsx
│   ├── Header.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── Spaces.jsx
│   ├── Amenities.jsx
│   ├── Gallery.jsx
│   ├── Pricing.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── FAQ.jsx
├── lib/
│   └── utils.js
├── App.jsx
├── main.jsx
└── index.css
```

## 🎯 Key Highlights

### Advanced Features
1. **Interactive Booking System** - Modal-based tour booking with form validation
2. **Dynamic Pricing Calculator** - Monthly/yearly billing toggle with savings display
3. **Image Gallery** - Lightbox with keyboard navigation
4. **Smart Search** - Real-time filtering across FAQ and spaces
5. **Responsive Navigation** - Mobile-optimized menu with smooth transitions
6. **Scroll to Top** - Convenient navigation for long pages
7. **Toast Notifications** - User feedback for actions

### Performance Optimizations
- Lazy loading for images
- Code splitting with React Router
- Optimized bundle size
- Fast refresh in development
- Production-ready builds

### Accessibility
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader friendly

## 🎨 Customization

### Theme Colors
Edit `src/index.css` to customize the color scheme:

```css
:root {
  --primary: oklch(0.60 0.14 190);
  --secondary: oklch(0.62 0.18 305);
  /* ... more variables */
}
```

### Content
- Update text content in respective page components
- Replace placeholder images in `src/assets/`
- Modify pricing plans in `src/pages/Pricing.jsx`
- Customize amenities in `src/pages/Amenities.jsx`

## 📱 Responsive Breakpoints

- **Mobile** - < 768px
- **Tablet** - 768px - 1024px
- **Desktop** - > 1024px
- **Large Desktop** - > 1280px

## 🔧 Configuration

### Vite Config
- React plugin with Fast Refresh
- Path aliases for clean imports
- Optimized build settings

### Tailwind Config
- Custom color system
- Extended animations
- Responsive utilities
- Dark mode support

## 🚀 Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel
```bash
vercel deploy
```

The `vercel.json` configuration is included for seamless deployment.

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email hello@Cavizaspace.com or visit our contact page.

---

Built with ❤️ using React, Vite, and Tailwind CSS
