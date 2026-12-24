# Cyberpunk Developer & SEO Portfolio - Muhammad Mudassir

> A production-ready personal portfolio website inspired by high-tech developer dashboard aesthetics, built for **Muhammad Mudassir** (SEO Expert | Web Developer | Shopify Expert).

![Portfolio Preview](./assets/images/hero-avatar.jpg)

## ⚡ Highlights & Features

- **Futuristic Cyberpunk Aesthetic**: High-contrast dark background (`#07080c`), glowing neon purple, pink, cyan accents, glassmorphism cards, and radial ambient lighting.
- **Starry Background Particles**: Lightweight vanilla HTML5 canvas engine rendering twinkling star particles and subtle mouse interaction.
- **Interactive Terminal Card**: Real-time typing animation widget displaying skills JSON schema and prompt commands.
- **Live GitHub REST API Data**: Dynamic fetching for `@Mudassir-Digital` showing real public repos, followers, following, creation date, and language distribution with a graceful fallback state ("Data unavailable").
- **Modular Data Structure**: All project links and metadata stored in an easy-to-edit JavaScript data file (`js/projects-data.js`).
- **Interactive Project Modals**: Highlighting SEO audit dashboards, Shopify store customizations, WordPress builds, and agency solutions.
- **Accessible & Responsive**: Optimized for desktop, tablet, and mobile displays with zero horizontal overflow, keyboard navigation accessibility, and fast load times without heavy external dependencies.

---

## 🛠️ Built With

- **HTML5**: Semantic markup with full ARIA accessibility standards.
- **CSS3**: Custom variables (`variables.css`), CSS Grid, Flexbox, glassmorphism backdrop filters, and keyframe animations.
- **Vanilla JavaScript**: Pure ES6+ scripts split cleanly into modular files (`particles.js`, `terminal.js`, `github.js`, `projects.js`, `main.js`).

---

## 📁 Directory Structure

```
portfolio-mudassir/
├── index.html               # Main HTML document
├── favicon.svg              # Custom neon SVG favicon
├── README.md                # Project documentation
├── css/
│   ├── variables.css        # Color tokens & theme properties
│   ├── main.css             # Resets & layout container
│   ├── components.css       # Cards, buttons, terminal, modal & toasts
│   ├── sections.css         # Hero, Tech Grid, Projects, GitHub & Contact
│   └── animations.css       # Keyframes, ticker scroll & scroll reveal
├── js/
│   ├── projects-data.js     # Single source of truth for project metadata
│   ├── particles.js         # Canvas starry particle animation
│   ├── terminal.js          # Hero terminal typing animation
│   ├── github.js            # Live GitHub API client & fallback handler
│   ├── projects.js          # Project grid & modal controller
│   └── main.js              # Scroll reveal, mobile drawer, & mailto form
└── assets/
    └── images/
        └── hero-avatar.jpg  # Hero developer avatar image
```

---

## 🚀 How to Run Locally

Because this project uses vanilla web standards, no `npm install` or build step is required!

1. Open a terminal in the project directory:
   ```bash
   cd portfolio-mudassir
   ```
2. Start a simple local HTTP server (using Python or Node):
   - **Python**:
     ```bash
     python -m http.server 8000
     ```
   - **Node.js**:
     ```bash
     npx serve .
     ```
3. Open `http://localhost:8000` in your web browser.

---

## 🌐 Deploying to GitHub Pages

1. Create a new GitHub repository named `portfolio` or `Mudassir-SEO-Expert.github.io`.
2. Push all project files to the `main` branch.
3. In your repository settings, navigate to **Pages**.
4. Under **Build and deployment** -> **Source**, select `Deploy from a branch` and set the branch to `main` / `root (/)`.
5. Save the configuration. Your site will automatically go live at:
   `https://mudassir-digital.github.io/Mudassir-SEO-Expert.github.io/`

---

## 📝 Updating Projects & Social Links

- **To update projects**: Edit `js/projects-data.js` and modify titles, descriptions, tags, demo URLs, or GitHub source links.
- **To update social links or contact info**: Edit the social cards section in `index.html`.

---

## 📄 License

Created with ❤️ for **Muhammad Mudassir** © 2026. All rights reserved.
