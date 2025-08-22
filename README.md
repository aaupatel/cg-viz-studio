# 3dimli - Digital Commerce Platform Clone

This is a functional, responsive clone of the **3dimli digital commerce platform's landing page**, built with **Next.js** and bootstrapped with **create-next-app**.

The project showcases a modern, animated user interface with a persistent dark/light theme, component-based architecture, and file-based routing.

---

## 🛠 Tech Stack

- **Framework**: Next.js
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Font**: Poppins (via `next/font`)

---

## ✨ Features

- **Responsive Design**: Fully responsive layout with a desktop top navigation bar and a mobile-specific bottom navigation bar.
- **Animated Hero Section**: Typewriter effect for the headline and interactive, floating bubble icons with tooltips.
- **Component-Based Architecture**: Modular, reusable components (e.g., `Navbar`, `HeroSection`, `BottomNavigation`).
- **Persistent Dark/Light Theme**: Saved in `localStorage`, persists across reloads without flashing incorrect theme.
- **File-Based Routing**: Dedicated pages for Home (`/`), Features (`/features`), and Pricing (`/pricing`).
- **Custom 404 Page**: User-friendly error page for non-existent routes.

---

## 🚀 Getting Started

Follow these steps to run the project locally:

### 1. Clone the Repository

```bash
git clone https://github.com/aaupatel/cg-viz-studio.git
```

### 2. Navigate to the Project Directory

```bash
cd cg-viz-studio
```

### 3. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 4. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Now open [http://localhost:3000](http://localhost:3000) in your browser to see the result.  
You can start editing the main page by modifying **`app/page.tsx`**.

---

## 📂 Project Structure

The project follows a standard **Next.js App Router** structure:

```bash
src/
├─ app/ # Routes & pages
│ ├─ layout.tsx # Root layout (Navbar + BottomNavigation)
│ ├─ page.tsx # Home page
│ ├─ features/ # Features page
│ ├─ pricing/ # Pricing page
│ └─ not-found.tsx # Custom 404 page
│
├─ components/ # Reusable components
│ ├─ layout/ # Shared layout (e.g., BottomNavigation.tsx)
│ ├─ sections/ # Large page sections (e.g., HeroSection.tsx)
│ └─ Navbar.tsx # Main navigation bar
│
├─ context/ # React Context providers (e.g., ThemeContext.tsx)
└─ hooks/ # Custom hooks (e.g., useTheme.ts)
```

## 🌍 Deploy on Vercel

The easiest way to deploy your Next.js app is with **Vercel**, the creators of Next.js.

Check out the [Next.js Deployment Documentation](https://nextjs.org/docs/deployment) for more details.
