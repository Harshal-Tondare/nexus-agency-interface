# NEXUS | Digital Transformation & Strategy

A dark-themed, animated single-page website for **NEXUS**, a digital consultancy specializing in system architecture, cloud migration, and enterprise strategy. Built with smooth scroll animations, GSAP-driven transitions, and a modern, editorial-style layout.

## ✨ Features

- **Smooth scrolling** powered by [Locomotive Scroll](https://locomotivemtl.github.io/locomotive-scroll/)
- **Scroll-triggered animations** using [GSAP](https://gsap.com/) + `ScrollTrigger`
- **Animated intro/loading sequence** on page load
- **Interactive mega-menu navigation** with hover-triggered dropdown containing services, industries, and contact info
- **Infinite auto-scrolling tech stack marquee** with edge blur masking
- **Case study section** with hover-to-play video previews
- **Expandable service accordions** (Consultancy / Engineering) using native `<details>` elements
- **Scroll-scrubbed animations** on the process/methodology section
- **Responsive footer** with office, contact, socials, and legal links

## 🗂️ Project Structure

```
nexus/
├── index.html      # Main markup and page structure
├── style.css        # All styling (layout, animations, responsive units)
├── script.js         # GSAP + Locomotive Scroll animation logic
└── assets/            # Images/icons used in the tech stack marquee
    ├── c-.png
    ├── python.png
    ├── js.png
    ├── atom.png
    ├── social.png
    └── database.png
```

## 🧩 Page Sections

| Section | ID        | Description |
|---------|-----------|--------------|
| Hero        | `#page1` | Animated intro headline with morphing SVG icon and scrolling tech logos |
| Insights    | `#page2` | Industry insights & whitepaper cards |
| Case Studies | `#page4` | Featured project showcases with hover-video previews |
| Solutions   | `#page5` | Expandable service categories (Consultancy, Engineering) |
| Process     | `#page6` | Company methodology broken into Discovery, Design, Execution |
| Contact     | `#page7` | Footer with office details, contact info, and social links |

## 🛠️ Tech Stack

- **HTML5**
- **CSS3** (viewport-relative units for fluid responsiveness)
- **JavaScript (Vanilla)**
- **[GSAP 3.12.5](https://gsap.com/)** — animation engine
- **[GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)** — scroll-based animation triggers
- **[Locomotive Scroll 3.5.4](https://locomotivemtl.github.io/locomotive-scroll/)** — smooth scrolling
- **[Remix Icon](https://remixicon.com/)** — icon library

All external libraries are loaded via CDN — no build step or package manager required.

## 🚀 Getting Started

1. Clone or download this repository.
2. Make sure the `assets/` folder (containing the tech logo images) sits alongside `index.html`.
3. Open `index.html` directly in a browser, or serve it locally:

   ```bash
   # Using Python
   python3 -m http.server 8000

   # Using Node (http-server)
   npx http-server .
   ```

4. Visit `http://localhost:8000` in your browser.

> **Note:** Since Locomotive Scroll and GSAP ScrollTrigger rely on proper DOM measurement, it's recommended to serve the site via a local server rather than opening the HTML file directly via `file://`.

## 📌 Notes

- Replace the placeholder contact details, social links (`#`), and legal pages with real content before deploying.
- The `ai-demo.mp4` video reference in the Case Studies section should be added to the project root (or update the path) for the hover-preview to work.
- Font is set to `'Gilroy'` in `style.css`; ensure the font is licensed/loaded or swap for an alternative if not available.
- Layout uses `vw`-based units extensively for a fluid, large-screen-first design — test thoroughly on smaller viewports and consider adding more breakpoints for mobile.

## 📄 License

© 2025 NEXUS Systems. All Rights Reserved.
