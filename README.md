# Chouhan Park View Website

A modern, responsive real estate website built with Next.js 15, showcasing premium properties in Bhilai City Centre.

## 🏠 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Built with Shadcn/UI components
- **SEO Optimized**: Complete meta tags, sitemap, and robots.txt
- **Lead Generation**: Contact forms and lead capture system
- **Admin Dashboard**: View and manage leads
- **Performance**: Optimized images and lazy loading
- **PWA Ready**: Web manifest for mobile app-like experience

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended) or Docker

## 📁 Project Structure

```
chouhan-park-view/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── about/             # About page
│   ├── admin/             # Admin dashboard
│   ├── bungalows/         # Bungalow collection
│   ├── commercial/        # Commercial spaces
│   ├── contact/           # Contact page
│   ├── discover/          # Discover page
│   ├── flats/             # Flat collection
│   ├── gallery/           # Gallery page
│   ├── plots/             # Plot collection
│   └── register/          # Registration page
├── components/            # Reusable components
│   ├── forms/             # Form components
│   ├── layout/            # Layout components
│   ├── navigation/        # Navigation components
│   ├── property/          # Property-related components
│   └── ui/                # Shadcn/UI components
├── lib/                   # Utility functions
└── public/                # Static assets
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chouhan-park-view
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Deploy automatically** - Vercel will detect Next.js and deploy

### Docker

1. **Build the Docker image**
   ```bash
   docker build -t chouhan-park-view .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 chouhan-park-view
   ```

### Other Platforms

The app can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
# Optional: Add any environment variables here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Customization

1. **Update site information** in `app/layout.tsx`
2. **Modify property data** in respective page components
3. **Customize styling** in `tailwind.config.ts`
4. **Add your domain** in `app/sitemap.ts` and `app/robots.ts`

## 📱 Pages Overview

- **Homepage** (`/`) - Hero section and featured properties
- **Discover** (`/discover`) - Project overview and amenities
- **Bungalows** (`/bungalows`) - Luxury bungalow collection
- **Plots** (`/plots`) - Residential and commercial plots
- **Flats** (`/flats`) - Modern apartment collection
- **Commercial** (`/commercial`) - Commercial spaces
- **Gallery** (`/gallery`) - Property images and virtual tours
- **About** (`/about`) - Company information and team
- **Register** (`/register`) - Lead generation form
- **Contact** (`/contact`) - Contact form and information
- **Admin** (`/admin/leads`) - Lead management dashboard

## 🎨 Design System

The website uses a consistent design system with:
- **Primary Color**: Blue (#3b82f6)
- **Typography**: Geist Sans and Geist Mono fonts
- **Components**: Shadcn/UI component library
- **Icons**: Lucide React icon set
- **Responsive**: Mobile-first design approach

## 📊 Performance

- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: Next.js Image component with lazy loading
- **Bundle Size**: Optimized with code splitting

## 🔒 Security

- **Input Validation**: Zod schemas for all forms
- **XSS Protection**: Proper escaping and sanitization
- **CSRF Protection**: Built-in Next.js protection
- **Security Headers**: Configured in Vercel deployment

## 📈 SEO Features

- **Meta Tags**: Complete Open Graph and Twitter Cards
- **Sitemap**: Auto-generated XML sitemap
- **Robots.txt**: Search engine crawler instructions
- **Structured Data**: Ready for schema markup
- **Performance**: Optimized for Core Web Vitals

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary software developed for Chouhan Group.

## 📞 Support

For support and inquiries, contact:
- **Email**: info@chouhanparkview.com
- **Phone**: +91 98765 43210
- **Website**: [chouhanparkview.com](https://chouhanparkview.com)

---

Built with ❤️ for Chouhan Park View