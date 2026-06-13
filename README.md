<div align="center">

# 🎬 Animated Navigation

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

_A hands-on project to master CSS3 and JavaScript animations — no external libraries, just pure web._

</div>

## 📖 About

**Animated Navigation** is a single-page project built to explore element animation using only HTML5, CSS3 and Vanilla JavaScript, without relying on any external animation library or API.

The page is composed of 5 full-height sections (100vh), each with a unique theme color to clearly define its region. Navigation is done through an overlay triggered by a hamburger menu button, which animates into an X icon when activated. The overlay slides in smoothly and reveals 5 color-matched anchor links — one for each section — with staggered animations to create a dynamic feel. Clicking an anchor closes the overlay and scrolls directly to the selected section.

## ✨ Features

- 🍔 **Hamburger menu** that animates into an ✖ when clicked
- 🎨 **5 themed sections**, each with its own color identity
- 🖥️ **Full-screen overlay** that slides in with a smooth CSS transition
- ⚓ **Staggered anchor animations** with incremental delay for a dynamic entrance
- 🔗 **Anchor navigation** that closes the overlay and scrolls to the target section
- ⚡ **No external libraries** — pure CSS3 and Vanilla JavaScript

## 🎥 Demo

![Screenshot](screenshot.png)

🔗 [**Live Demo**](https://pmbfsa.github.io/animated-navigation/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v26+
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/pmbfsa/animated-navigation.git
   cd animated-navigation
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```
   > [!INFO]
   > The production build is output to the `docs/` folder, configured for GitHub Pages deployment.

## 🛠️ Built With

| Technology                                                            | Description                            |
| --------------------------------------------------------------------- | -------------------------------------- |
| [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML)            | Semantic page structure                |
| [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS)              | Styling, transitions and animations    |
| [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | DOM manipulation and interaction logic |
| [Vite 8](https://vitejs.dev/)                                         | Development server and build tool      |

---

## 📁 Project Structure

```
animated-navigation/
├── docs/               # Production build (GitHub Pages deploy)
├── public/
│   ├── background.avif # Background image
│   └── favicon.png     # Page favicon
├── src/
│   ├── styles/
│   │   └── style.css   # Main stylesheet
│   └── main.js         # Main JavaScript file
├── index.html          # Entry point
├── package.json
├── screenshot.png      # Project screenshot for README
└── vite.config.js      # Vite configuration
```

## 📄 License

This project is licensed under the **GNU General Public License v3.0**. See the [LICENSE](LICENSE) file for details.
