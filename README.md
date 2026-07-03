<div align="center">
  <h1>GrowthMitra 🚀</h1>
  <p><strong>AI-powered growth platform for Indian small vendors</strong></p>
  <p>Empowering local businesses with festival strategies, targeted marketing content, and sales plans using Google Gemini AI.</p>
</div>

---

## 📖 Table of Contents
- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
- [Usage & Development](#usage--development)
- [API Reference](#api-reference)


---

## 🎯 About the Project

GrowthMitra is a comprehensive, modern web platform designed specifically to help Indian small vendors and shop owners navigate the digital landscape. By leveraging the power of **Google Gemini 1.5 Flash**, GrowthMitra generates tailored marketing and sales strategies, especially focused on upcoming Indian festivals. Vendors can generate ready-to-post marketing captions, business growth ideas, and customized promotional posters within seconds.

---

## ✨ Key Features

### User Experience & Dashboard
- **Secure Authentication**: Robust JWT-based login and registration.
- **Dynamic Dashboard**: Real-time AI usage statistics, activity tracking, and calculated growth scores.
- **Mobile-First Design**: Fully responsive layout using Tailwind CSS v4 and Framer Motion for smooth animations.

### AI-Powered Tools
- **Festival Strategy Generator**: Tailored marketing plans based on upcoming festivals (including product suggestions, pricing, and tips).
- **Marketing Content Creator**: Instantly generate Instagram/Facebook captions, hashtags, and engagement tips.
- **Sales & Offer Strategy**: Formulate effective discount structures and upselling techniques.
- **Marketing Content Management**: Save, view, and reuse generated content from the AI history panel.

### Utilities
- **Poster Generator**: Automatically create downloadable promotional posters (Instagram 1:1 and Story 9:16 aspect ratios) via `html2canvas`.
- **API Security**: Strict rate limiting (20 requests per 15 minutes per IP) to prevent AI abuse.

---

## 🛠 Technology Stack

### Frontend
- **Framework**: React 19 + Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS v4, `clsx`
- **Animations**: Framer Motion
- **Icons & Charts**: Lucide React, Recharts
- **Forms & Validation**: React Hook Form

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB (Mongoose)
- **AI Integration**: Google Generative AI (`@google/generative-ai` - Gemini 1.5 Flash)
- **Security**: JSON Web Tokens (JWT), `bcryptjs`, Express Rate Limit

---

## 📂 Project Structure

```
growthmitra/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Full page views
│   │   ├── store/          # Redux slices and store config
│   │   └── utils/          # Helper functions
│   └── package.json        
├── server/                 # Node.js backend
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Auth and rate limiting
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routing
│   ├── services/           # AI and business logic
│   └── package.json
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (v18 or higher)
- MongoDB instance (Local or Atlas)
- Google Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/growthmitra.git
   cd growthmitra
   ```

2. **Install Backend Dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Environment Variables

#### Backend (`/server/.env`)
Create a `.env` file in the `server` directory and add the following:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/growthmitra
JWT_SECRET=your_super_secret_jwt_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```
> **Note:** Get your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

#### Frontend (`/client/.env`)
Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000
```

---

## 💻 Usage & Development

### 1. Seed Initial Data
Populate the database with upcoming festivals:
```bash
cd server
node data/festivals.seed.js
```

### 2. Start the Application
You need to run both the frontend and backend servers simultaneously.

**Terminal 1 (Backend):**
```bash
cd server
npm start # or nodemon server.js for development
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

---

## 🔌 API Reference

### Authentication
- `POST /api/auth/register` - Register a new vendor
- `POST /api/auth/login` - Authenticate and receive JWT
- `GET /api/auth/me` - Get current user profile (Protected)

### Festivals
- `GET /api/festivals` - Fetch upcoming festivals

### AI Services *(Protected & Rate Limited)*
- `POST /api/ai/festival-strategy` - Generate a festival marketing plan
- `POST /api/ai/marketing` - Generate a marketing caption and hashtags
- `POST /api/ai/sales-strategy` - Generate a sales & discount strategy
- `GET /api/ai/history` - Retrieve the user's past 10 AI generations
- `GET /api/ai/counts` - Get usage statistics by generation type
- `DELETE /api/ai/history/:id` - Delete a specific AI generation record

---


---
<div align="center">
  <p>Built with ❤️ for Indian Small Businesses.</p>
</div>
