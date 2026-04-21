# 🏙️ AI Future City Designer

A full-stack web app that uses **DALL-E 3** to generate futuristic city images
and **GPT-4** to power an urban planning chatbot.

---

## ✨ Features

- 🎨 **AI City Generation** — Describe a city, get a stunning image in seconds
- 💬 **Urban AI Chatbot** — Chat with a GPT-4 expert on city planning
- 💾 **Save to MongoDB** — Store your favourite designs
- 🖼️ **Gallery View** — Browse, filter, and delete saved designs
- ⬇️ **Download Images** — Save any city as a PNG

---

## 🛠️ Tech Stack

| Layer     | Technology                      |
|-----------|---------------------------------|
| Frontend  | React.js, Custom CSS            |
| Backend   | Node.js, Express.js             |
| AI Images | OpenAI DALL-E 3                 |
| AI Chat   | OpenAI GPT-4o-mini              |
| Database  | MongoDB Atlas (Mongoose)        |
| Hosting   | Vercel (frontend) + Render (backend) |

---

## 📁 Project Structure

```
ai-future-city/
├── backend/
│   ├── controllers/
│   │   ├── cityController.js   # Image generation + CRUD
│   │   └── chatController.js   # GPT-4 chatbot
│   ├── models/
│   │   └── Design.js           # MongoDB schema
│   ├── routes/
│   │   ├── cityRoutes.js
│   │   └── chatRoutes.js
│   ├── server.js               # Express app entry
│   ├── package.json
│   └── .env.example            # ← copy to .env
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── ChatBot.js
    │   │   └── CityCard.js
    │   ├── pages/
    │   │   ├── LandingPage.js
    │   │   ├── Dashboard.js
    │   │   └── GalleryPage.js
    │   ├── services/
    │   │   └── api.js          # All axios API calls
    │   ├── styles/
    │   │   └── global.css
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## 🚀 Local Setup (Step by Step)

### 1. Clone / Download the project

```bash
git clone https://github.com/YOUR_USERNAME/ai-future-city.git
cd ai-future-city
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
OPENAI_API_KEY=sk-your-key-here
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/futurecity
FRONTEND_URL=http://localhost:3000
PORT=5000
```

Start the backend:
```bash
npm run dev
# ✅ Server running on port 5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
# .env already has: REACT_APP_API_URL=http://localhost:5000/api

npm start
# ✅ Opens at http://localhost:3000
```

---

## 🔑 Getting API Keys

### OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Create a new secret key
3. Add billing credits (DALL-E costs ~$0.04/image)
4. Paste into `backend/.env`

### MongoDB Atlas (Free)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster → Get connection string
3. Whitelist your IP address (Network Access)
4. Paste URI into `backend/.env`

---

## 📡 API Reference

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| POST   | `/api/generate-city`  | Generate AI city image   |
| POST   | `/api/chat`           | Chat with urban AI       |
| POST   | `/api/save-design`    | Save design to MongoDB   |
| GET    | `/api/designs`        | Fetch all saved designs  |
| DELETE | `/api/designs/:id`    | Delete a design          |

---

## ☁️ Deployment

### Frontend → Vercel
```bash
npm install -g vercel
cd frontend && npm run build
vercel --prod
```
Add env variable in Vercel dashboard:
```
REACT_APP_API_URL = https://your-backend.onrender.com/api
```

### Backend → Render
1. Push to GitHub
2. render.com → New Web Service → Connect repo → select `/backend`
3. Build: `npm install` | Start: `node server.js`
4. Add all `.env` variables in Render dashboard

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| `Invalid API key` | Check `.env`, ensure no extra spaces |
| `MongoDB connect failed` | Whitelist your IP in Atlas Network Access |
| `CORS error` | Set `FRONTEND_URL` in backend `.env` |
| `Image not showing` | DALL-E URLs expire in 1 hr — open in new tab quickly |
| `Rate limit` | Wait 60 seconds between requests |

---

## 📝 License
MIT — Free for educational use.
