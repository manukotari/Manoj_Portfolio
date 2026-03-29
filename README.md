# Manoj's Personal Portfolio

A modern, responsive personal portfolio website built with React, TypeScript, and Tailwind CSS. Hosted on Vercel and showcasing projects, skills, and experience.

## Features

✨ **Responsive Design** - Mobile-first layout that works on all devices
🌙 **Dark Mode** - Toggle between light and dark themes
⚡ **Fast Performance** - Built with Vite for optimal build speed
🎨 **Modern UI** - Beautiful design with smooth animations
📱 **SEO Optimized** - Meta tags and semantic HTML
🔧 **Easy to Customize** - Well-organized component structure

## Sections

- **Hero** - Eye-catching introduction with social links
- **About** - Overview of skills and background
- **Education** - Academic qualifications and timeline
- **Experience** - Professional work history
- **Skills** - Technical expertise and proficiency levels
- **Projects** - Showcase of recent projects
- **Contact** - Contact form and information
- **Footer** - Quick navigation and social links

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Deployment**: Vercel

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx      # Navigation bar with dark mode toggle
│   ├── Hero.tsx           # Hero/landing section
│   ├── About.tsx          # About me section
│   ├── Education.tsx      # Education timeline
│   ├── Experience.tsx     # Work experience timeline
│   ├── Skills.tsx         # Skills and proficiency
│   ├── Projects.tsx       # Project showcase
│   ├── Contact.tsx        # Contact form
│   └── Footer.tsx         # Footer
├── App.tsx                 # Main app component
├── main.tsx               # Entry point
└── index.css              # Global styles

```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd "path/to/Manoj Portofolio"
```

2. **Install dependencies**
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Customization

### Update Personal Information

1. **Hero Section** (`src/components/Hero.tsx`)
   - Update intro text
   - Change social media links

2. **About Section** (`src/components/About.tsx`)
   - Modify bio and highlights
   - Update statistics

3. **Education** (`src/components/Education.tsx`)
   - Add your educational background
   - Update dates and institutions

4. **Experience** (`src/components/Experience.tsx`)
   - Add work experience
   - Update job descriptions

5. **Skills** (`src/components/Skills.tsx`)
   - Add/remove skills
   - Update proficiency levels

6. **Projects** (`src/components/Projects.tsx`)
   - Replace project details
   - Update GitHub and live links
   - Change project icons/emojis

7. **Contact** (`src/components/Contact.tsx`)
   - Update contact email and phone
   - Add your social media URLs
   - Configure form submission (implement backend)

### Styling

The portfolio uses Tailwind CSS. Customize:

- **Colors**: Update `tailwind.config.js` theme colors
- **Animations**: Modify keyframes in `tailwind.config.js`
- **Typography**: Change font sizes and weights in Tailwind classes

## Deployment to Vercel

### Method 1: Using Vercel CLI

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

### Method 2: GitHub Integration (Recommended)

1. **Push to GitHub**
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect Vite and configure settings
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain
   - Update DNS records according to Vercel instructions

## Form Submission

The contact form is currently a frontend-only implementation. To make it functional:

1. **Using EmailJS** (Recommended for beginners)
   ```bash
   npm install @emailjs/browser
   ```
   - Sign up at [emailjs.com](https://www.emailjs.com)
   - Update the form handler in `Contact.tsx`

2. **Using a Backend Service**
   - Create an API endpoint
   - Update form submission in `Contact.tsx`

## Environment Variables

Create a `.env.local` file for sensitive data:
```
VITE_API_URL=your_api_url
VITE_EMAIL_SERVICE_ID=your_emailjs_service_id
```

## Performance

- ⚡ Optimized Vite build
- 📦 Code splitting and lazy loading
- 🎯 Optimized images
- 🔄 Smooth animations with CSS

## SEO

The portfolio includes:
- Meta descriptions
- Open Graph tags ready to implement
- Semantic HTML structure
- Mobile-friendly responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

For any questions or suggestions, feel free to reach out:
- Email: your.email@example.com
- GitHub: [Your GitHub](https://github.com)
- LinkedIn: [Your LinkedIn](https://linkedin.com)

---

Built with ❤️ by Manoj
