# TechNova - Company Landing Page

A professional, multi-page static website built with Next.js 16, featuring Static Site Generation (SSG) and modern web technologies.

## Features

- **Multi-page Structure**: Home, About Us, Services, and Contact pages
- **Modern UI**: Built with Tailwind CSS and ShadCN UI components
- **Server Components**: Leverages Next.js App Router with Server Components by default
- **Responsive Design**: Fully responsive layout that works on all devices
- **TypeScript**: Fully typed for better developer experience

## Project Structure

```
company-landing/
├── app/
│   ├── layout.tsx          # Root layout with Header and Footer
│   ├── page.tsx            # Home page
│   ├── about/
│   │   └── page.tsx        # About Us page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── contact/
│   │   └── page.tsx        # Contact page (Client Component)
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # ShadCN UI components
│   ├── Header.tsx          # Navigation header
│   └── Footer.tsx          # Footer component
└── lib/
    └── utils.ts            # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd company-landing
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

### Home Page (`/`)
- Hero section with compelling headline
- Feature cards showcasing company benefits
- Call-to-action sections

### About Us (`/about`)
- Company story and history
- Core values
- Team information
- Mission and vision

### Services (`/services`)
- Comprehensive service offerings
- Service cards with descriptions
- Process overview
- Consultation CTA

### Contact (`/contact`)
- Contact form (UI only - functionality to be added)
- Contact information cards
- Multiple contact methods

## Technologies

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **ShadCN UI**: High-quality component library
- **Lucide React**: Icon library

## Key Concepts Demonstrated

### Server Components
By default, all components in Next.js App Router are Server Components, which means:
- They run on the server
- Can directly access databases and APIs
- Reduce client-side JavaScript bundle size
- Improve performance and SEO

### Client Components
The Contact page uses `"use client"` directive because it needs:
- React hooks (`useState`)
- Event handlers for form submission
- Client-side interactivity

### Static Site Generation (SSG)
This project is perfect for SSG because:
- All pages are static content
- No dynamic data fetching required
- Can be pre-rendered at build time
- Excellent performance and SEO

## Build for Production

```bash
npm run build
```

This will create an optimized production build with all pages statically generated.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [ShadCN UI Documentation](https://ui.shadcn.com)

