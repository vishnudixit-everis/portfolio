# Vishnu Dixit - Portfolio Website

A world-class personal portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Features modern glassmorphism design, smooth animations, and professional aesthetics comparable to portfolios of engineers at top AI companies.

**Local preview:** Follow the Getting Started instructions below. The configured domain is not currently verified as a live deployment.

## ✨ Features

- **Modern Design**: Glassmorphism + minimal dark theme
- **Fully Responsive**: Mobile-first design with seamless desktop experience
- **Smooth Animations**: Framer Motion powered animations throughout
- **Interactive Elements**: Custom cursor, animated background, scroll progress
- **Project Filtering**: Filter projects by category
- **SEO Optimized**: Complete meta tags, Open Graph, Twitter cards, sitemap
- **Fast Loading**: Optimized images, code splitting, lazy loading
- **ATS-Friendly**: Structured content for applicant tracking systems
- **Production Ready**: Clean, maintainable TypeScript code

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
vishnu-portfolio/
├── public/
│   ├── manifest.json
│   ├── robots.txt
│   ├── icon.svg
│   └── Resume_latest_.pdf
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   ├── not-found.tsx
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── AchievementsSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   └── ContactSection.tsx
│   │   └── ui/
│   │       ├── AnimatedBackground.tsx
│   │       ├── ClientEffects.tsx
│   │       ├── CustomCursor.tsx
│   │       └── ScrollProgress.tsx
│   └── lib/
│       ├── data.ts        # All portfolio content
│       └── utils.ts
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vishnudixit-everis/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 📝 Customization

### Update Your Information

All personal data is centralized in `src/lib/data.ts`:

```typescript
// Update your personal info
export const personalInfo = {
  name: 'Your Name',
  title: 'Your Title',
  email: 'your.email@example.com',
  // ... other fields
}

// Update skills, experience, projects, etc.
```

### Styling

- **Colors**: Modify the color palette in `tailwind.config.ts`
- **Fonts**: Change fonts in `src/app/layout.tsx`
- **Global Styles**: Edit `src/app/globals.css`

### Adding Projects

Add new projects to the `featuredProjects` array in `src/lib/data.ts`:

```typescript
{
  title: 'Project Name',
  description: 'Short description',
  longDescription: 'Detailed description',
  image: '/projects/your-project.png',
  technologies: ['Tech1', 'Tech2'],
  category: 'GenAI', // or 'AI/ML', 'Systems', 'Automation'
  highlights: ['Feature 1', 'Feature 2'],
  github: 'https://github.com/...',
  demo: 'https://demo-url.com',
  featured: true,
}
```

## 🎨 Design System

### Color Palette

| Color | Usage |
|-------|-------|
| Primary (Indigo) | CTAs, links, highlights |
| Accent (Fuchsia) | Gradients, special elements |
| Background (#0a0a0f) | Main background |
| Foreground (#f8fafc) | Text color |

### Components

- **Glass**: `glass` class for glassmorphism effect
- **Buttons**: `btn-primary`, `btn-secondary`
- **Cards**: `card` class with hover effects
- **Tags**: `tag` class for skill/tech tags

## 📱 Responsive Breakpoints

| Breakpoint | Screen Size |
|------------|-------------|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables (if any)
   - Deploy!

3. **Custom Domain** (Optional)
   - Add your domain in Vercel dashboard
   - Update DNS records
   - Enable HTTPS (automatic)

### Other Platforms

#### Netlify
```bash
npm run build
# Deploy the `.next` folder
```

#### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Variables

Create a `.env.local` file for local development:

```env
# Analytics (optional)
NEXT_PUBLIC_GA_ID=your-ga-id

# Contact form backend (optional)
CONTACT_API_URL=your-api-url
```

## 📊 Performance

The portfolio is optimized for:

- **Lighthouse Score**: 95+ on all metrics
- **Core Web Vitals**: Passes all thresholds
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## 📄 Adding Assets

### Resume
Place your resume PDF at `public/resume.pdf`

### Project Images
Add project screenshots to `public/projects/`:
- Recommended size: 1200x630px (16:9)
- Format: PNG or WebP

### Favicon
Replace icons in `public/`:
- `favicon.ico`
- `icon.svg`
- `apple-touch-icon.png`
- `icon-192.png`
- `icon-512.png`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Design inspiration from portfolios at OpenAI, Anthropic, and Google DeepMind
- Icons by [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

---

**Built with ❤️ by Vishnu Dixit**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/its-dikshit)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/its-dikshit)
