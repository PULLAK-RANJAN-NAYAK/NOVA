# Nova AI — Gemini Chatbot Demo

A premium dark-luxury AI chatbot demo built with **React + Vite + Node.js + Gemini API**.

---

## Folder Structure

```
ai-chatbot-demo/
├── backend/
│   ├── server.js          ← Express + Gemini API
│   ├── package.json
│   └── .env               ← Your API key goes here (create this)
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── hooks/
│       │   └── useChat.js          ← Chat state + API calls
│       └── components/
│           ├── ChatWidget.jsx      ← Floating chatbot UI
│           └── HeroPage.jsx        ← Landing page
│
├── .gitignore
└── README.md
```

---

## Step 1 — Get Your Gemini API Key

1. Go to → https://aistudio.google.com/app/apikey
2. Click **"Create API Key"**
3. Copy the key — you'll use it in Step 3

---

## Step 2 — Setup the Backend

```bash
# Navigate to backend folder
cd ai-chatbot-demo/backend

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

---

## Step 3 — Add Your API Key

Open `backend/.env` and replace the placeholder:

```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3001
```

---

## Step 4 — Start the Backend

```bash
# Inside backend/ folder
npm run dev
```

You should see:
```
🚀 Nova AI Backend running on http://localhost:3001
📡 Gemini API: ✅ Connected
```

---

## Step 5 — Setup the Frontend

Open a **new terminal tab**:

```bash
# Navigate to frontend folder
cd ai-chatbot-demo/frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

You should see:
```
  VITE ready in 300ms
  ➜  Local: http://localhost:5173/
```

---

## Step 6 — Open the App

Open your browser: **http://localhost:5173**

- You'll see the Nova AI landing page
- Click the **golden spark button** (bottom right)
- Start chatting with Gemini AI!

---

## API Flow

```
User types message
      ↓
React frontend (port 5173)
      ↓
Vite proxy → Express backend (port 3001)
      ↓
Google Gemini API (gemini-1.5-flash)
      ↓
AI response → back to chat UI
```

---

## Features

- ✅ Floating chat widget (open/close)
- ✅ Real Gemini AI responses
- ✅ Typing indicator animation
- ✅ Chat history per session
- ✅ Clear chat button
- ✅ Enter to send, Shift+Enter for new line
- ✅ Auto-scroll to latest message
- ✅ Error handling with user-friendly messages
- ✅ Dark luxury UI with gold accents
- ✅ Fully responsive design

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `❌ Missing API Key` | Check `backend/.env` has the correct key |
| `Failed to get response` | Make sure backend is running on port 3001 |
| Frontend can't reach backend | Vite proxy in `vite.config.js` handles this |
| Port already in use | Change `PORT=3002` in `.env` and update vite.config.js |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Backend | Node.js, Express 4 |
| AI | Google Gemini 1.5 Flash |
| Icons | Lucide React |
| Fonts | Playfair Display, DM Sans |
