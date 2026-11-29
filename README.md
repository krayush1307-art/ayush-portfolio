# Ayush Kumar | Personal Portfolio

A modern, responsive personal portfolio showcasing my education, technical skills, projects, achievements, and experience. Built with React and Vite, featuring an AI-powered portfolio assistant with Gemini integration.

🌐 **Live Website:** https://ayush-portfolio-eight-lyart.vercel.app/

💻 **GitHub Repository:** https://github.com/krayush1307-art/ayush-portfolio

---

## About

Hi, I'm Ayush Kumar, a B.Tech graduate in Electronics and Communication Engineering from NIT Patna (2025).

I'm a fresher exploring opportunities in software development, with an interest in Java, full-stack development, and AI-powered applications.

This portfolio brings together my academic background, technical skills, projects, and achievements in one place.

## Features

- Responsive design for desktop, tablet, and mobile devices.
- Interactive hero section and navigation.
- About me and education sections.
- Technical skills showcase.
- Projects and achievements.
- Experience and certifications.
- Interactive portfolio assistant powered by Google Gemini.
- Text-to-speech functionality.
- Video-based avatar interactions.
- Contact form integration using EmailJS.

## Tech Stack

**Frontend**

- React.js
- Vite
- JavaScript
- Tailwind CSS
- HTML5 and CSS3

**Backend**

- Node.js
- Express.js
- Google Gemini API
- REST APIs

**Tools & Deployment**

- Git and GitHub
- VS Code
- Vercel (Frontend)
- Render (Backend)
- EmailJS

## Featured Projects

### 1. Voice-Driven Smart Shopping Assistant

A voice-based shopping assistant using the Web Speech API to provide an interactive shopping experience.

### 2. Culinary Delights

A full-stack food delivery web application featuring a user-friendly interface and food ordering functionality.

### 3. Aayushman

A personal project included in my development portfolio.

## Project Structure

```text
ayush-portfolio/
├── public/
│   ├── certificates/
│   ├── images/
│   ├── models/
│   └── videos/
├── server/
│   └── index.js
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── .env
├── .gitignore
├── package.json
└── vite.config.js
```

## Run Locally

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/krayush1307-art/ayush-portfolio.git
cd ayush-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root directory.

```env
GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:5173

VITE_API_URL=

VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Never commit your actual API keys or secret credentials to GitHub.

### 4. Start the backend

Open a terminal and run:

```bash
npm run dev:server
```

### 5. Start the frontend

Open another terminal and run:

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

## Deployment

The project uses separate hosting services for frontend and backend.

| Service     | Platform |
| ----------- | -------- |
| Frontend    | Vercel   |
| Backend     | Render   |
| Source Code | GitHub   |

### Frontend Environment Variables (Vercel)

```env
VITE_API_URL=https://your-render-backend.onrender.com
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Backend Environment Variables (Render)

```env
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=https://your-vercel-frontend.vercel.app
```

### Backend Configuration

- Build Command: `npm install`
- Start Command: `npm start`
- Root Directory: `./`

## Contact

- **GitHub:** https://github.com/krayush1307-art
- **Portfolio:** https://ayush-portfolio-eight-lyart.vercel.app/

---

⭐ If you find this project interesting, feel free to explore the repository.

**Built with curiosity and a passion for learning.**
