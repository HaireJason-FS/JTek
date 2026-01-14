# J-Tek

J-Tek is a modern tech support platform designed to provide simplified, on-demand technical assistance for individuals and businesses. This repository currently focuses on the **Home page UI and navigation foundation**, built as part of an incremental, multi-week development process.

---

## 📌 Current Scope (Home Page Only)

At this stage, the project includes:

- Top navigation bar (layout + structure)
- Hero section with primary call-to-action
- Plans overview (Basic, Plus, Premium)
- Secondary call-to-action buttons
- Footer with company, support, legal links, and newsletter signup
- Global layout and styling foundation

Additional pages (Plans, Team, Contact, Booking, etc.) will be added in future updates, and this README will be expanded accordingly.

---

## 🎨 Design Reference

- **Design System (Reference Only):** Flowbite (used in Figma for layout, spacing, and component inspiration)
- **Color Inspiration:** Backstage (Spotify) design system for muted text and hierarchy tones

> No external CSS or UI libraries are used in the actual codebase.  
> All styles are implemented manually using SCSS to comply with assignment requirements.

---

## 🛠️ Tech Stack

- **React** (Vite)
- **SCSS** (custom styling, no CSS frameworks)
- **JavaScript (ES6+)**

> Axios and backend API integration are planned for a later phase when booking functionality is introduced.

---

## 📁 Project Structure (Relevant to Current Scope)

```plaintext
src/
├── components/
│   ├── navigation/
│   │   ├── NavBar.jsx
│   │   ├── NavItem.jsx
│   │   └── NavBar.scss
│   ├── PlanCard.jsx
│   ├── PlanCard.scss
│   ├── Footer.jsx
│   └── Footer.scss
│
├── layouts/
│   └── MainLayout.jsx
│
├── pages/
│   └── Home.jsx
│
├── styles/
│   ├── _variables.scss
│   ├── _global.scss
│   └── main.scss
│
├── App.jsx
└── main.jsx
