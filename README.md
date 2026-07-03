<div align="center">
  <h1>GrowthMitra 🚀</h1>
  <p><strong>AI-powered growth platform for Indian small vendors</strong></p>
  <p>Empowering local businesses with festival strategies, targeted marketing content, and sales plans using Google Gemini AI.</p>
</div>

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
---
<div align="center">
  <p>Built with ❤️ for Indian Small Businesses.</p>
</div>
