# ShipIt Pages — Learn to Publish on GitHub Pages

An interactive, mobile-responsive tutorial website and Progressive Web App (PWA) designed to teach beginners how to deploy static websites using GitHub Pages.

---

## Live Demo

https://github.com/user-attachments/assets/7ef2e0e5-8d08-490d-bba8-69ba9ed29adb

---

## Features & Sections

- **Home:** Introduces GitHub Pages static web hosting, displays live online/offline status, and provides a one-click PWA install button.
- **Getting Started:** Outlines prerequisites (GitHub account, lowercase `index.html`, modern browser) and includes an annotated SVG architecture diagram.
- **Tutorial:** Walks through creating a public repository with a `README`, uploading all project files via **Add file → Upload files**, enabling Pages on `main / (root)`, and verifying the live HTTPS URL—accompanied by three custom SVG illustrations and a captioned screen-recorded walkthrough (`tutorial-demo.mp4`).
- **Practice:** Includes a JavaScript-powered Deployment Readiness Checklist with a live progress bar and a 3-question Skill Check Quiz with instant validation.
- **Tips & Resources:** Highlights common deployment pitfalls (case-sensitive file paths, local file paths, build caching) and official documentation links.

---

## Progressive Web App (PWA) Support

- **Web App Manifest (`manifest.json`):** Configured with custom `192×192` and `512×512` PNG icons, app name, theme colors, and `standalone` display mode.
- **Service Worker (`sw.js`):** Caches core HTML, CSS, JavaScript, Bootstrap assets, and SVG diagrams on install so the instructional content remains accessible offline.

---

## Project Structure

```text
├── index.html
├── styles.css
├── app.js
├── manifest.json
├── sw.js
├── README.md
└── assets/
    ├── logo.svg
    ├── icon-192.png
    ├── icon-512.png
    ├── step1-repo.svg
    ├── step2-upload.svg
    ├── step3-live.svg
    ├── diagram-ui.svg
    └── tutorial-demo.mp4
