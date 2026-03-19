# LabConnect LIMS - Frontend

Detailed, production-ready frontend for the LabConnect Laboratory Information Management System. Built using pure React, React Router, Axios, and Vanilla CSS without utilizing any UI frameworks like Tailwind or Material UI.

## Tech Stack
- React 18 (Functional Components & Hooks)
- React Router DOM v6
- Axios for API requests
- JWT-Decode for Parsing Auth Tokens
- Pure CSS (Custom layout, flexbox, grid, and variables)
- Vite for fast build tooling

## Folder Structure
```text
frontend/
├── index.html        # Entry point HTML
├── package.json      # Dependencies and scripts
├── vite.config.js    # Vite configuration
└── src/
    ├── App.jsx       # Root router component
    ├── App.css       # App specific tweaks
    ├── index.css     # Global styles, CSS Variables, Typography
    ├── main.jsx      # React DOM renderer
    ├── api/
    │   └── axios.js  # Axios instance and JWT interceptors
    ├── context/
    │   └── AuthContext.jsx # Authentication state, login & logout functions
    ├── components/   # Pure CSS reusable UI components (Sidebar, Navbar, Card, etc.)
    └── pages/        # All major application routes grouped by Role (Login, Dashboard, Orders, Workflow, Specimen, Results, TestCatalog)
```

## Setup & Run Instructions

**Prerequisites**: You must have Node.js installed on your system.

1. **Open your terminal** and navigate to this `frontend` directory:
   ```bash
   cd c:\Users\91939\Downloads\LabConnectApplication\frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Access the application**:
   Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).
5. **Connecting to the Backend**:
   Ensure your Spring Boot backend REST API is running (default configuration in `src/api/axios.js` expects the backend on `http://localhost:8080/api`).

## Note
The authentication logic automatically extracts user details (like `role` and `email`) from the configured JWT token upon a successful login event. Ensure the backend JWT payload aligns with these claims.
