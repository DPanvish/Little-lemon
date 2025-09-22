## Little Lemon — Meta Front-End Developer Capstone

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white) 
![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?logo=react-router&logoColor=white) 
![Create React App](https://img.shields.io/badge/CRA-5.0.1-09D3AC?logo=create-react-app&logoColor=white) 
![Font Awesome](https://img.shields.io/badge/Font%20Awesome-6-528DD7?logo=fontawesome&logoColor=white) 
![Testing Library](https://img.shields.io/badge/Testing%20Library-13-E33332?logo=testing-library&logoColor=white) 
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black) 
![CSS](https://img.shields.io/badge/CSS-Modern%20Normalize-2965F1?logo=css3&logoColor=white)

---

### 🧭 Overview
A single-page React application for the fictional Little Lemon restaurant, built as the capstone project for the Coursera Meta Front-End Developer Professional Certificate. It showcases routing, component composition, form handling, basic validation, and a simulated API.

### ✨ Features
- Responsive layout with header, footer, and content sections
- Client-side routing with a 404 fallback and WIP routes
- Booking form with controlled inputs and basic validation
- Simulated API for available times and form submission
- Accessible UI considerations and semantic markup

### 🧱 Tech Stack
- React 18 with Create React App
- React Router DOM 6 for routing
- Font Awesome (React bindings) for icons
- modern-normalize for CSS reset
- Testing Library (installed; tests scaffolded in repo)

### 📁 Project Structure
```
src/
  App.js                # Route definitions inside shared layout
  index.js              # App bootstrap, router, ScrollToTop
  components/
    layout/             # Header, Footer, Layout, ScrollToTop
    pages/
      Home/             # Hero, Weekly Specials, Testimonials, Our Story
      Bookings/         # BookingForm, ConfirmedBooking, helpers
      NotFound/         # 404 page
      UnderConstruction/# Placeholder page for WIP routes
  utils/
    fakeAPI.js          # Seeded random time slots + submit stub
    pages.js            # Centralized route config (name, path, nav visibility)
```

### 🚀 Getting Started
Prerequisites: Node 16+ recommended.

1) Install dependencies
```bash
npm install
```

2) Run the development server
```bash
npm start
```

3) Build for production
```bash
npm run build
```

4) Run tests (watch mode)
```bash
npm test
```

### 🗺️ App Routes
- `/` — Home
- `/about` — Under construction
- `/menu` — Under construction
- `/bookings` — Reservations page with booking form
- `/confirmed-booking` — Confirmation screen after submit
- `/order-online` — Under construction
- `/login` — Under construction
- `*` — 404 Not Found

### 🧪 Testing
Testing Library and Jest are configured via Create React App. Example tests are located under `src/components/pages/Bookings/`.

### ♿ Accessibility Notes
- Semantic HTML for landmarks (`header`, `main`, `footer`)
- Labeled form fields and inline error messaging
- Keyboard-friendly navigation and focusable links

### 📦 Scripts
- `npm start` — Start dev server
- `npm run build` — Production build
- `npm test` — Run tests
- `npm run eject` — Eject from CRA (irreversible)

### 📚 Acknowledgements
- Built as part of the Coursera Meta Front-End Developer Professional Certificate capstone project.
- Images and copy are provided for educational purposes in the course context.

### 📄 License
This repository is for educational use. If you intend to reuse or publish, consider adding a standard license (e.g., MIT) suitable for your needs.


