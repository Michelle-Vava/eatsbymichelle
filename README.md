# Eats by Michelle

> Premium home cooking services in Halifax. Chef-quality meals for your week, events, and special moments.

A modern, responsive web application showcasing **Eats by Michelle** — a Halifax-based home cook service specializing in comfort food with elevated flavor. This platform enables customers to explore services, view menus, get price estimates, and book personalized meal experiences.

## About

**Eats by Michelle** is a home cooking service that brings restaurant-quality meals into the comfort of your home. Whether you need weekly meal prep, event catering, or custom menu planning, Michelle creates dishes that are seasoned, satisfying, and made with care.

The business offers:
- Custom menu planning tailored to dietary preferences and needs
- Generous portions with fresh ingredients
- Flexible delivery options (weekly or bi-weekly batches)
- Event catering services for intimate gatherings and special occasions
- Budget-friendly options and premium meal experiences

## Features

### 🎯 Core Functionality
- **Interactive Service Catalog** - Browse multiple service offerings with detailed pricing and descriptions
- **Interactive Pricing Estimator** - Wizard-style tool to get instant price estimates based on service type, guest count, and preferences
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop experiences
- **Service Pages** - Dedicated pages for Meal Prep and Event Catering with in-depth information
- **Booking Modal** - Easy-to-use booking interface integrated throughout the site

### 🎨 User Experience
- **Modern UI/UX** - Clean, professional design with smooth animations using Framer Motion
- **Progressive Web App (PWA)** - Installable on mobile devices for app-like experience
- **Lazy Loading Images** - Optimized image loading for better performance
- **Skeleton Loaders** - Smooth content loading states
- **Toast Notifications** - User-friendly feedback system
- **Story Carousel** - Instagram-style stories showcasing services and testimonials
- **Sticky Estimate Bar** - Persistent CTA for easy access to pricing estimator

### 📱 Mobile-First Features
- Mobile-optimized navigation and CTAs
- Touch-friendly swipeable service carousels
- Viewport-fit for safe area insets on modern devices
- Optimized for iOS and Android

## Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite 7** - Fast build tool and dev server
- **React Router DOM 7** - Client-side routing
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth UI transitions

### UI Components & Libraries
- **Lucide React** - Beautiful icon system
- **Embla Carousel** - Touch-friendly carousel component

### Build & Development Tools
- **ESLint** - Code linting and quality checks
- **TypeScript ESLint** - TypeScript-specific linting rules
- **Vite PWA Plugin** - Progressive Web App support
- **Sharp** - Image optimization

## Project Structure

```
eatsbymichelle/
├── eats-by-michelle/          # Main application directory
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   ├── sections/      # Page sections (Hero, About, Gallery, etc.)
│   │   │   ├── ui/            # UI components (Header, Footer, Modals, etc.)
│   │   │   └── ...            # Service components
│   │   ├── pages/             # Route pages
│   │   │   ├── Home.tsx       # Homepage
│   │   │   ├── MealPrep.tsx   # Meal prep service page
│   │   │   ├── EventCatering.tsx  # Event catering page
│   │   │   ├── BudgetAssist.tsx   # Budget assist page
│   │   │   └── MobileServices.tsx # Mobile services page
│   │   ├── data/              # Data files and constants
│   │   │   └── services.ts    # Service definitions and pricing
│   │   ├── styles/            # Global styles
│   │   ├── assets/            # Static assets (images, fonts, etc.)
│   │   ├── App.tsx            # Main app component with routing
│   │   └── main.tsx           # Application entry point
│   ├── public/                # Public static files
│   ├── scripts/               # Build and utility scripts
│   ├── index.html             # HTML entry point
│   ├── package.json           # Dependencies and scripts
│   ├── vite.config.ts         # Vite configuration
│   ├── tsconfig.json          # TypeScript configuration
│   └── README.md              # Vite + React template info
└── README.md                  # This file
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Michelle-Vava/eatsbymichelle.git
   cd eatsbymichelle
   ```

2. **Navigate to the application directory**
   ```bash
   cd eats-by-michelle
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

### Development

Run the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Building for Production

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Create production build (TypeScript + Vite) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint on the codebase |

## PWA Support

This application is configured as a Progressive Web App (PWA) with:
- Offline support through service worker
- Installable on mobile devices
- App manifest for app-like experience
- Cached assets for faster loading
- Network-first strategy for dynamic content

## Deployment

The application is designed to be deployed on static hosting platforms such as:
- **Vercel**
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**

Simply build the project (`npm run build`) and deploy the `dist/` directory.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contact & Links

- **Website**: [eatsbymichelle.com](https://eatsbymichelle.com)
- **Instagram**: Follow for menu updates and behind-the-scenes content
- **Booking**: Available through the website's booking modal

## License

This project is private and proprietary.

---

**Built with ❤️ in Halifax, Nova Scotia**
