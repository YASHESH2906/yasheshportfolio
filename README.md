# YTportfolio - 3D Wizardry & Magic

An interactive, wand-inspired portfolio project featuring 3D graphics (React Three Fiber), Framer Motion animations, and a Node.js backend to handle contact form magic.

---

## 🚀 Project Overview

This project is a high-performance React application built with **Vite** for the frontend and **Node.js (Express)** for the backend. It uses **GSAP** and **Three.js** to create an immersive, wizardry-themed portfolio experience.

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS, Framer Motion, GSAP, React Three Fiber (Three.js)
- **Backend:** Node.js, Express, Nodemailer, CORS, Dotenv

---

## 📂 Project Structure

```text
YTportfolio/
├── backend/            # Express Server & API logic
│   ├── .env            # Environment variables
│   ├── package.json    # Backend dependencies
│   └── server.js       # Main server file
├── src/                # Project source code (React)
│   ├── assets/         # Images, fonts, and model files
│   ├── components/     # Reusable UI wizard components
│   └── sections/       # Layout sections (Home, Tech, Journey, etc.)
├── public/             # Static assets
└── package.json        # Frontend dependencies
```

---

## 🧙 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/)

### 2. Installation

From the project root, run:

```bash
# Install frontend dependencies
npm install

# Navigate to backend and install dependencies
cd backend
npm install
```

### 3. Backend Configuration

Create a `.env` file in the `backend/` directory (already created for you) and configure your email credentials for the contact form:

```env
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
RECEIVER_EMAIL=your_email@gmail.com
```

### 4. Running the Project

Open **two terminals** to run both the frontend and backend:

**Terminal 1 (Frontend):**
```bash
npm run dev
```

**Terminal 2 (Backend):**
```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

---

## ⚡ API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/` | Checks if the backend is alive. |
| **POST** | `/api/contact` | Handles name, email, and message submissions. |

---

## ✨ Features
- **3D Wizardry:** Interactive models and custom cursors.
- **Scroll Effects:** Journey and Tech Stack reveal with GSAP.
- **Parchment Styling:** Themed components for a magical feel.
- **Form Handling:** Submits data through a secure Express API.

---

## 🚀 Vercel Deployment Guide

To deploy this project to Vercel, follow these steps:

### 1. Push to GitHub
Ensure all your changes (including the new `backend/` folder and `vercel.json`) are committed and pushed to a GitHub repository.

### 2. Connect to Vercel
1.  Go to the [Vercel Dashboard](https://vercel.com/dashboard) and click **"New Project"**.
2.  Import your GitHub repository.

### 3. Project Configuration
During the import process:
-   **Framework Preset:** Keep as **Vite** (Vercel will detect the root `package.json`).
-   **Build & Development Settings:** Vercel should auto-detect the build command (`npm run build`).

### 4. Environment Variables
Under the **Environment Variables** section, add the magic keys from your `.env` (excluding the PORT):
-   `EMAIL_USER`
-   `EMAIL_PASS`
-   `RECEIVER_EMAIL`

### 5. Deploy
Click **"Deploy"**. Vercel will build your React frontend as a static site and your Express backend as serverless functions (configured via `vercel.json`).

