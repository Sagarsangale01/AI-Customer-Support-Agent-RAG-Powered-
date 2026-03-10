# AI Customer Support Agent (RAG-Powered)

**A Production-Ready AI Support Assistant for Actionable Knowledge Retrieval**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)
[![Tailwind](https://img.shields.io/badge/Tailwind--CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)](https://js.langchain.com/)

---

## 🌟 Overview

The **AI Customer Support Agent** is a professional, full-stack RAG (Retrieval-Augmented Generation) application designed to convert company documentation into a searchable, interactive intelligence. It doesn't just answer questions; it provides grounded responses based strictly on the uploaded knowledge base, eliminating hallucinations and ensuring high accuracy.

Built with a "Premium-First" mindset, this project demonstrates professional engineering practices in AI integration, text processing pipelines, and responsive UX design.

---

## 🖼️ Visual Experience

| **Chat Interface** | **Knowledge Management (Admin)** |
|:---:|:---:|
| ![Chat](./doc/screenshots/chat.png) | ![Admin](./doc/screenshots/admin.png) |
| **PDF Processing** | **Mobile Optimization** |
| ![Processing](./doc/screenshots/processing.png) | ![Responsive](./doc/screenshots/mobile.png) |

---

## 🚀 Key Features

- **🧠 Advanced RAG Architecture**: Implements a complete ingestion pipeline (Load -> Split -> Embed -> Store) using LangChain to bridge private data with LLMs.
- **⚡ Semantic Search**: Uses vector embeddings to find exact information within huge PDF documents, even if keywords don't match perfectly.
- **🔄 Document Syncing**: Real-time PDF parsing and indexing via a dedicated Admin Dashboard.
- **💬 Context-Aware Conversations**: Maintains chat history to allow natural, multi-turn follow-up questions from customers.
- **📱 Premium UI/UX**: A glassmorphism-inspired dashboard built with React and Tailwind CSS 4, optimized for dark/light modes and accessibility.
- **🛡️ Factually Grounded**: Configured with strict system prompts to ensure responses are derived only from your documentation.

---

## 🏗️ System Architecture

The application follows a modular **Client-Server Architecture** optimized for AI-driven data processing.

```mermaid
graph TD
    User([User]) -->|Question| FE[React Frontend]
    Admin([Admin]) -->|PDF Documents| FE
    FE -->|API Calls| BE[Node.js Backend]
    
    subgraph "RAG Pipeline"
    BE -->|1. Parse & Chunk| LC[LangChain]
    LC -->|2. Generate Embeddings| OpenAI[OpenAI Embeddings]
    OpenAI -->|3. Store/Search| VS[(Memory Vector Store)]
    VS -->|4. Retrieve Context| BE
    BE -->|5. Question + Context| GPT[OpenAI GPT-4o]
    end
    
    BE -->|Grounded Response| FE
    FE -->|Render| UI[Interactive Chat]
```

### Technical Workflow:
1.  **Ingestion**: PDFs are split into 1000-character chunks with fixed overlap to maintain context.
2.  **Indexing**: Each chunk is converted into a 1536-dimensional vector embedding.
3.  **Retrieval**: The system uses cosine similarity to find the most relevant document sections for any user query.
4.  **Augmentation**: The prompt is enriched with the retrieved context before being sent to GPT-4o.

---

## 🛠️ Technology Stack

### **Frontend**
- **Core**: React.js 19 (Vite)
- **Styling**: Tailwind CSS 4 with Glassmorphism UI
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React

### **Backend**
- **Runtime**: Node.js & Express
- **AI Orchestration**: LangChain.js
- **LLM**: OpenAI GPT-4o & Text-Embedding-3-Small
- **File Handling**: Multer for PDF uploads

---

## ☁️ Cloud & DevOps Readiness

This project is architected for modern cloud environments:

-   **Hosting**: Compatible with **AWS (EC2/S3)**, **Vercel**, or **Render**.
-   **Security**: API keys managed via environment variables and hidden from the client-side.
-   **Scalability**: Modular vector store configuration allows easy migration to **Pinecone** or **Redis VL**.
-   **Containerization**: Ready for **Docker** deployment with separate frontend/backend services.

---

## 🏁 Getting Started

### 1. Installation
```bash
# Clone the repository
git clone https://github.com/Sagarsangale01/ai-customer-support-agent.git

# Install dependencies
npm install
cd server && npm install
cd ../client && npm install
```

### 2. Configuration
Create a `.env` file in the **server** directory:
```env
PORT=5000
OPENAI_API_KEY=your_key_here
```

### 3. Running Locally
```bash
# From the root directory:
npm run dev
```

---

## 📖 Extended Documentation
- 📂 [Architecture Deep-Dive](./ARCHITECTURE.md)
- 📂 [RAG Strategy](./doc/AI_STRATEGY.md)
- 📂 [Project Structure](./doc/PROJECT_STRUCTURE.md)

---

**Submitted by Sagar Sangle**  
*Full-Stack Developer | AI Enthusiast | Cloud Architect*  
[LinkedIn](https://www.linkedin.com/in/sagar-sangale-15031994/) | [GitHub](https://github.com/Sagarsangale01) | [Portfolio](http://sagarsangale.in/)
