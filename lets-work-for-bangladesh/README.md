# Let's Work for Bangladesh

The official website for **Let's Work for Bangladesh** — a community-driven
initiative empowering people through skills training, job placement, and
sustainable opportunity across Bangladesh.

Built with **React** and **Vite**.

## ✨ Features

- Responsive, mobile-first single-page site
- Sticky navigation with mobile hamburger menu
- Animated hero, live impact stats, and program cards
- Interactive success-story carousel
- Accessible contact form with client-side validation
- Bangladesh flag-inspired theme (green & red), no external UI dependencies

## 🗂️ Project structure

```
lets-work-for-bangladesh/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx            # App entry point
    ├── App.jsx             # Page composition
    ├── styles/
    │   └── index.css       # Global styles & design tokens
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Stats.jsx
        ├── About.jsx
        ├── Programs.jsx
        ├── Stories.jsx
        ├── GetInvolved.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## 🚀 Getting started

Requires Node.js 18+.

```bash
# from the project directory
cd lets-work-for-bangladesh

# install dependencies
npm install

# start the dev server (http://localhost:3000)
npm run dev

# create a production build
npm run build

# preview the production build locally
npm run preview
```

## 🎨 Customizing

- **Colors & spacing** live as CSS custom properties at the top of
  `src/styles/index.css` (`:root`).
- **Content** (programs, stats, stories, contact details) is defined as simple
  arrays at the top of each component — edit those to update copy.
- The contact form currently succeeds client-side; wire the `handleSubmit`
  function in `src/components/Contact.jsx` to your API or email service for
  production.

## 📄 License

MIT
