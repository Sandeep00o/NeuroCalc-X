# NeuroCalc X 🧠✨  
### AI-Powered, Visually Immersive Smart Calculator

NeuroCalc X is a full-stack, AI-enhanced calculator that understands **natural language**, supports **voice interaction**, and dynamically routes user queries through a **hybrid AI inference system**. It combines local NLP logic for speed, cloud and on-device LLMs for reasoning, and a visually stunning, motion-driven UI.

---

## 🚀 Features

- 🧠 **Natural Language Math**
  - Examples:  
    `add 25 and 17`  
    `explain 25 + 17`  
    `square root of 144`

- ⚡ **Hybrid AI Inference**
  - Local rule-based NLP for instant computation
  - OpenAI GPT for complex reasoning & explanations
  - Optional on-device LLM (Ollama) for privacy-first AI

- 🎙️ **Voice → Math → Speech**
  - Speech-to-text input
  - Text-to-speech output

- ✨ **Visually Stunning UI**
  - Glassmorphic design
  - Animated gradients
  - Cursor-based spotlight lighting
  - Motion-driven micro-interactions (Framer Motion)

- 🕒 **Animated Calculation History**
  - Timeline-style history with smooth transitions

---

## 🏗️ Architecture



Frontend (React + Vite)
│
├── Landing Page
├── Calculator UI (Motion + Glassmorphism)
│
├── Local NLP Engine (Fast Path)
│
└── Backend API (Node + Express)
├── OpenAI GPT (Cloud Reasoning)
└── Ollama (Local LLM – Optional)

**Design Philosophy:**  
Simple queries are handled locally for performance, while complex or explanatory queries are routed to LLMs — optimizing **latency, cost, and privacy**.

---

## 🛠️ Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Framer Motion
- React Router
- Web Speech API

### Backend
- Node.js
- Express
- OpenAI API
- Ollama (local LLM)
- dotenv, CORS

---

## ▶️ Run Locally
Open: http://localhost:5173

