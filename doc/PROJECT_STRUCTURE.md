# 📂 Project Structure

A guide to the organization of the **AI Customer Support Agent** codebase.

---

## 🏗 High-Level Structure

```text
ai-customer-support-agent/
├── client/              # Frontend React Application
├── server/              # Backend Node.js Application
├── doc/                 # Project Documentation & Screenshots
├── ARCHITECTURE.md      # Technical Architecture Deep Dive
└── package.json         # Root package manager & automation scripts
```

---

## 🎨 Client (Frontend)
The frontend is built with **Vite + React 19** and uses **Tailwind CSS 4** for styling.

```text
client/
├── src/
│   ├── components/      # Functional UI sections
│   │   ├── Chat.jsx     # AI Chat Interface
│   │   └── Admin.jsx    # Knowledge Base Uploads
│   ├── App.jsx          # Main application layout & state
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind imports & global styles
├── public/              # Static assets
└── vite.config.js       # Vite build configuration
```

---

## 🧠 Server (Backend)
The backend is a **Node.js Express** server that orchestrates the **RAG pipeline**.

```text
server/
├── uploads/             # Temporary storage for uploaded PDFs
├── index.js             # API Express server & routing
├── rag.js               # LangChain & AI logic (Brain of the app)
└── .env                 # Environment variables (OpenAI Key)
```

---

## 🔑 Key Files Summary

| File | Purpose |
|:---|:---|
| `rag.js` | Critical RAG logic: Parsing, Chunking, and Vector Retrieval. |
| `Chat.jsx` | Handles user interaction and displays AI responses. |
| `Admin.jsx` | Manages the PDF upload lifecycle and sync status. |
| `index.js` | Sets up the Express server and file upload middleware. |

---
**Created by Sagar Sangle**  
*Full-Stack Developer | AI Enthusiast | Cloud Architect*  
[LinkedIn](https://www.linkedin.com/in/sagar-sangale-15031994/) | [GitHub](https://github.com/Sagarsangale01) | [Portfolio](http://sagarsangale.in/)
