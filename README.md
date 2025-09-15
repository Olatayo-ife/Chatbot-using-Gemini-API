🌟 Gemini Chatbot with Node.js & MySQL

A simple AI-powered web chatbot built with Google Gemini API, Node.js (Express), MySQL, and vanilla JavaScript.
Users can type messages, receive real-time responses from the Gemini model, and view persisted conversation history.

🚀 Features

Google Gemini Integration – Uses the gemini-1.5-flash model for smart, multi-turn chat responses.

Full-Stack JavaScript – Node.js + Express backend with a lightweight vanilla JS frontend.

Persistent Chat History – Stores all user messages and bot replies in a MySQL database.

Secure API Key Handling – Environment variables via .env keep sensitive credentials safe.

Responsive Dark UI – Simple, clean chat interface with user messages on the right and bot replies on the left.

🛠️ Tech Stack
Layer	Technology
Backend	Node.js, Express
Database	MySQL (mysql2)
Frontend	HTML, CSS, JavaScript
API	Google Gemini API

Security	dotenv
📂 Project Structure
gemini-chatbot/
│
├─ server.js        # Express backend + Gemini API routes
├─ index.html       # Chat UI
├─ script.js        # Frontend logic (fetch + DOM updates)
├─ style.css        # Chat interface styling
├─ .env             # Environment variables (not committed)
└─ package.json     # Dependencies and scripts

⚡ Getting Started
1️⃣ Prerequisites

Node.js
 (v20+ recommended)

MySQL
 or XAMPP

A Google Gemini API Key