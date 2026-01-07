# Vedha Medical Services Website

A modern, responsive website for Vedha Medical Services built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Home Sample Collection** - Book diagnostic tests from the comfort of your home
- ⚡ **Quick Turnaround** - Get reports within 24-48 hours
- ✅ **NABL Accredited** - All tests processed at certified laboratories
- 📱 **Responsive Design** - Works seamlessly on all devices
- 🎨 **Modern UI** - Clean and professional design
- 📞 **Contact Form** - Easy booking and inquiry system
- 💬 **WhatsApp Integration** - Quick communication via WhatsApp

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── Features.tsx     # Key features
│   ├── Services.tsx     # Services section
│   ├── TestPackages.tsx # Test packages
│   ├── About.tsx        # About section
│   ├── WhyChooseUs.tsx  # Why choose us
│   ├── Contact.tsx      # Contact form
│   ├── Footer.tsx       # Footer
│   └── WhatsAppButton.tsx # WhatsApp floating button
└── public/              # Static assets
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework

## Customization

- Update contact information in `components/Contact.tsx` and `components/Footer.tsx`
- Modify WhatsApp number in `components/WhatsAppButton.tsx`
- Adjust colors in `tailwind.config.ts`
- Update content in respective component files

## License

This project is created for Vedha Medical Services.


