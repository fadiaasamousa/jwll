# Agent - Project Context

## Project: Luxe Jewels - Luxury Jewelry Website

### Technology Stack
- **Framework**: Next.js 15+ with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Fonts**: Playfair Display (serif), Inter (sans-serif)

### Color Palette
- **Primary**: Gold (#D4AF37)
- **Light Gold**: #E8C547
- **Dark Gold**: #B8960C
- **Background**: Ivory (#FFFEF7)
- **Text**: Black (#0a0a0a), Charcoal (#2a2a2a)

### Project Structure
```
jewelry-website/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Home page
│   │   ├── layout.tsx        # Root layout
│   │   ├── globals.css       # Global styles
│   │   ├── shop/
│   │   │   └── page.tsx      # Shop page with filters
│   │   ├── product/
│   │   │   └── [id]/
│   │   │       └── page.tsx  # Product details page
│   │   └── custom/
│   │       └── page.tsx      # Custom design page
│   └── components/
│       ├── Navbar.tsx        # Navigation component
│       ├── Footer.tsx        # Footer component
│       ├── Hero.tsx          # Hero section
│       ├── BestSellers.tsx   # Best sellers section
│       ├── Collections.tsx   # Collections section
│       └── Reviews.tsx       # Customer reviews section
```

### Pages Implemented
1. **Home Page** - Hero section, best sellers, collections, customer reviews
2. **Shop Page** - Product grid with filters (category, metal, gemstone, price)
3. **Product Details Page** - Image gallery, size selection, product info
4. **Custom Design Page** - Multi-step form for custom jewelry design

### Key Features
- Responsive design for all devices
- Luxury aesthetic with gold accents
- Smooth animations and transitions
- Product filtering system
- Interactive custom design wizard
- Customer testimonials carousel

### Development Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Notes
- Uses Unsplash images for product photos
- All components use 'use client' directive where needed
- Tailwind CSS for styling with custom color variables
- Custom animations in globals.css
