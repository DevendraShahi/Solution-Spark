# Solution Spark Education Consultancy

A professional, modern website for Solution Spark Education Consultancy - helping Nepali students study abroad in Japan, Australia, Canada, and Europe.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with class-variance-authority
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes (Dark/Light mode)
- **Forms**: React Hook Form + Zod

## 📁 Project Structure

```
solution-spark-edu/
├── app/
│   ├── globals.css          # Global styles & Tailwind config
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── contact/             # Contact page with form
│   ├── services/            # Services page
│   ├── success-stories/     # Success stories/testimonials
│   └── destinations/
│       ├── page.tsx         # All destinations
│       └── [slug]/          # Dynamic destination pages
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Navigation header
│   │   └── Footer.tsx       # Site footer
│   ├── ui/                  # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   └── badge.tsx
│   └── providers.tsx        # Theme provider
├── lib/
│   ├── utils.ts             # Utility functions
│   ├── constants.ts         # Site config, services, FAQs
│   └── destinations.ts      # Destination data
└── public/                  # Static assets
```

## 🛠️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Manual Deployment

```bash
npm run build
# Deploy .next folder to your hosting provider
```

## ✨ Features

- **Responsive Design**: Mobile-first, works on all devices
- **Dark/Light Mode**: Toggle between themes
- **SEO Optimized**: Meta tags, structured data
- **Performance**: Optimized images, lazy loading
- **Animations**: Smooth transitions with Framer Motion
- **Contact Form**: Quick assessment form
- **Dynamic Pages**: Country-specific destination pages

## 📞 Contact Information

- **Email**: sltnspark@gmail.com
- **Phone**: 01-4220880, 9851248324, 9860452376
- **Address**: Bagbazar-28, Siddhartha Marg, Kathmandu, Nepal
- **Facebook**: [Solution Spark Education Consultancy](https://www.facebook.com/sltnspark)

## 📄 License

© 2024 Solution Spark Education Consultancy. All rights reserved.
