# 🚀 Yassine Taboudrarte — Portfolio

A professional, fully bilingual (EN/FR) single-page portfolio website built with React 19, Vite, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🎨 Dark glassmorphism design with purple → cyan → orange gradient accents
- 🌐 Bilingual EN/FR with localStorage persistence
- ⚡ Animated sections with Framer Motion (fade-in, slide-up on scroll)
- 🖱️ Custom animated cursor (desktop)
- 🎥 Floating particle canvas background on Hero section
- ⌨️ Typewriter effect cycling through roles
- 📱 Fully responsive mobile-first layout
- 🧩 Project filter by technology
- 📧 Contact form with client-side validation

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 + Custom CSS |
| Animations | Framer Motion |
| Icons | React Icons + Lucide React |
| Typewriter | react-type-animation |
| i18n | Custom `useLanguage` hook (EN/FR JSON) |

## 📁 Folder Structure

```
my-portfolio/
├── public/
│   └── assets/
│       ├── cv.pdf          ← Drop your CV here
│       └── profile.jpg     ← Drop your photo here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── CustomCursor.jsx
│   ├── context/
│   │   └── LanguageContext.jsx
│   ├── locales/
│   │   ├── en.json
│   │   └── fr.json
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/my-portfolio.git
cd my-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## 🎨 Customization

### Personal Info
Update the following files:
- **`src/locales/en.json`** — English text content
- **`src/locales/fr.json`** — French text content
- **`src/components/Contact.jsx`** — Update `SOCIAL_LINKS` array with your real URLs
- **`src/components/Footer.jsx`** — Update social links
- **`src/components/Projects.jsx`** — Update `PROJECT_META` with your GitHub URLs

### Colors / Design Tokens
All design tokens are in **`src/index.css`** under `:root {}`:
```css
--color-purple: #a855f7;
--color-cyan: #06b6d4;
--color-orange: #f97316;
--bg-primary: #0f0f1a;
```

### CV Download
Place your CV at: `public/assets/cv.pdf`

### Profile Photo
Place your photo at: `public/assets/profile.jpg` (240×240px+ recommended, square)

### EmailJS Integration (Contact Form)
1. Create a free account at [emailjs.com](https://emailjs.com)
2. Install: `npm install @emailjs/browser`
3. In `src/components/Contact.jsx`, replace the `handleSubmit` simulation with:
```js
import emailjs from '@emailjs/browser';

await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  { name: form.name, email: form.email, message: form.message },
  'YOUR_PUBLIC_KEY'
);
```

## 📝 License

MIT © 2025 Yassine Taboudrarte
