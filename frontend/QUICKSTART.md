# Quick Start Guide - CavizaSpace Website

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## 📋 What's Included

### Pages (8 Total)
1. **Home** (`/`) - Hero, features, pricing preview, testimonials
2. **Spaces** (`/spaces`) - Workspace catalog with filtering
3. **Amenities** (`/amenities`) - Facilities showcase
4. **Gallery** (`/gallery`) - Visual tour with lightbox
5. **Pricing** (`/pricing`) - Detailed pricing plans
6. **About** (`/about`) - Company info, team, timeline
7. **FAQ** (`/faq`) - Searchable questions & answers
8. **Contact** (`/contact`) - Contact form & info

### Key Components
- **Header** - Responsive navigation with theme toggle
- **Footer** - Links, social media, contact info
- **BookingModal** - Tour booking form
- **ScrollToTop** - Smooth scroll to top button
- **UI Components** - Button, Card, and more

### Features
✅ Dark/Light theme with persistence
✅ Fully responsive design
✅ Smooth animations
✅ Form validation
✅ Toast notifications
✅ SEO optimized
✅ Accessible (WCAG compliant)

## 🎨 Customization Quick Tips

### Change Colors
Edit `src/index.css`:
```css
:root {
  --primary: oklch(0.60 0.14 190);    /* Teal */
  --secondary: oklch(0.62 0.18 305);  /* Purple */
}
```

### Update Content
- **Company Name**: Search for "CavizaSpace" and replace
- **Contact Info**: Update in `src/layout/Header.jsx` and `Footer.jsx`
- **Pricing**: Edit `src/pages/Pricing.jsx`
- **Amenities**: Edit `src/pages/Amenities.jsx`

### Add Images
1. Place images in `src/assets/`
2. Import in components: `import myImage from '../assets/myImage.png'`
3. Use in JSX: `<img src={myImage} alt="Description" />`

## 🔧 Common Tasks

### Add a New Page
1. Create file in `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`:
```jsx
<Route path="newpage" element={<NewPage />} />
```
3. Add link in `src/layout/Header.jsx`

### Modify Navigation
Edit `src/layout/Header.jsx`:
```jsx
const navigation = [
  { name: "Home", href: "/" },
  { name: "Your Page", href: "/yourpage" },
  // ... more items
];
```

### Change Theme Default
Edit `src/context/ThemeContext.jsx`:
```jsx
const [theme, setTheme] = useState(() => {
  return localStorage.getItem("theme") || "light"; // Change to "light"
});
```

## 📱 Testing Responsive Design

### Browser DevTools
1. Open DevTools (F12)
2. Click device toolbar icon
3. Test different screen sizes

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Theme Not Persisting
Check browser localStorage is enabled and not blocked

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com)

## 🎯 Next Steps

1. ✅ Customize colors and branding
2. ✅ Replace placeholder content
3. ✅ Add real images
4. ✅ Configure contact form backend
5. ✅ Set up analytics
6. ✅ Deploy to production

## 💡 Pro Tips

- Use the theme toggle to test both light and dark modes
- Test all forms before deployment
- Optimize images before adding them
- Use the booking modal for lead generation
- Keep the FAQ page updated with real questions

## 🚀 Ready to Deploy?

```bash
# Build production version
npm run build

# Preview production build locally
npm run preview

# Deploy to Vercel (if configured)
vercel deploy
```

---

Need help? Check the main README.md for detailed documentation!
