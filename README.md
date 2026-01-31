# PopX - Authentication App

A modern, responsive authentication and profile management application built with Next.js, TypeScript, and Tailwind CSS.

## 🌐 Live Demo

**Production URL**: [https://educase-website.vercel.app](https://educase-website.vercel.app)

**Alternative URL**: [https://educase-website-lchj1x6tq-pundruvarshith17-7870s-projects.vercel.app/](https://educase-website-lchj1x6tq-pundruvarshith17-7870s-projects.vercel.app/)

## ✨ Features

- **Modern Authentication UI**: Clean and intuitive login and signup pages
- **User Profiles**: User profile management page with profile information display
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Theme switching with dark mode support
- **Beautiful UI Components**: Custom-built UI components with consistent styling
- **Type-Safe**: Built with TypeScript for better code quality and safety
- **Next.js 16**: Latest Next.js with Turbopack for fast development

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: Custom built UI component library
- **Fonts**: Google Fonts (Bricolage Grotesque, Lato)
- **Animations**: TW Animate CSS
- **Package Manager**: pnpm / npm
- **Deployment**: [Vercel](https://vercel.com/)

## 📁 Project Structure

```
educase-website/
├── app/                          # Next.js app directory
│   ├── page.tsx                 # Landing/Home page
│   ├── layout.tsx               # Root layout component
│   ├── globals.css              # Global styles
│   ├── login/
│   │   └── page.tsx             # Login page
│   ├── signup/
│   │   └── page.tsx             # Sign up page
│   └── profile/
│       └── page.tsx             # User profile page
├── components/                   # Reusable React components
│   ├── theme-provider.tsx       # Theme context provider
│   └── ui/                      # UI component library
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       ├── form.tsx
│       └── ... (60+ UI components)
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts            # Mobile detection hook
│   └── use-toast.ts             # Toast notification hook
├── lib/                          # Utility functions
│   └── utils.ts                 # Helper utilities
├── public/                       # Static assets
│   ├── icon.svg
│   ├── placeholder-logo.png
│   └── ...
├── styles/                       # Global stylesheet
│   └── globals.css
├── next.config.mjs              # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Project dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (or 20+)
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**:
```bash
git clone https://github.com/mrvarshith17/Educase-website-design.git
cd educase-website
```

2. **Install dependencies**:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. **Run the development server**:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. **Open in browser**:
Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📄 Available Pages

- **Home Page** (`/`): Landing page with sign up and login options
- **Login Page** (`/login`): User authentication page
- **Signup Page** (`/signup`): New user registration page
- **Profile Page** (`/profile`): User profile information display

## 🎨 UI Components

The project includes 60+ pre-built UI components:

- Buttons, Inputs, Forms
- Cards, Dialogs, Modals
- Navigation menus, Breadcrumbs
- Tables, Dropdowns, Accordions
- Alerts, Toasts, Spinners
- And many more!

All components are fully customizable and styled with Tailwind CSS.

## 📦 Build & Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

The project is already deployed to Vercel. To deploy updates:

```bash
vercel --prod
```

Or push to GitHub and Vercel will auto-deploy with the GitHub integration.

## 🔧 Configuration

### Tailwind CSS

Customize colors, spacing, and other design tokens in `tailwind.config.ts`:

```typescript
--primary: 108 46 255;
--secondary: 214 198 255;
--accent: 108 46 255;
--destructive: 220 38 38;
```

### Next.js

Modify Next.js behavior in `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // configuration options
};
```

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🌙 Dark Mode

The application includes built-in dark mode support. Users can toggle between light and dark themes using the theme provider.

## 📊 Performance

- **Next.js Turbopack**: Ultra-fast build times
- **CSS-in-JS**: Optimized styling with Tailwind
- **Code Splitting**: Automatic route-based code splitting
- **Image Optimization**: Optimized image delivery

## 📈 Analytics

Google Analytics integration via Vercel Analytics for tracking user engagement and performance metrics.

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🔗 Links

- **GitHub Repository**: [https://github.com/mrvarshith17/Educase-website-design](https://github.com/mrvarshith17/Educase-website-design)
- **Live Application**: [https://educase-website.vercel.app](https://educase-website.vercel.app)
- **Vercel Dashboard**: [https://vercel.com/pundruvarshith17-7870s-projects/educase-website](https://vercel.com/pundruvarshith17-7870s-projects/educase-website)

## 👨‍💻 Author

**Varshith** - Created with ❤️

## 📧 Support

For support, email or create an issue in the GitHub repository.

## 🎯 Future Enhancements

- [ ] User authentication backend integration
- [ ] Database connection (MongoDB/PostgreSQL)
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Social login (Google, GitHub, etc.)
- [ ] User dashboard with analytics
- [ ] Admin panel
- [ ] API endpoint documentation

---

**Happy Coding!** 🚀
