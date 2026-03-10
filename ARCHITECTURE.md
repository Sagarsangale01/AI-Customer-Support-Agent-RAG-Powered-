# Project Architecture & RAG Pipeline

This document explains the technical implementation of the AI Customer Support Agent, specifically focusing on the Retrieval-Augmented Generation (RAG) pipeline created by **Sagar Sangle**.

---

## 🏗 System Architecture Overview

The application is built in two main parts:
1.  **Frontend (React/Vite)**: Provides a premium, user-friendly interface for administration (uploading docs) and customer support (chatting).
2.  **Backend (Node.js/Express)**: Manages all AI interactions, file storage, and the processing pipeline.

---

## 🧠 The RAG Pipeline Deep Dive

The core intelligence of this project resides in `server/rag.js`. Here's the sequence of events when a file is processed and a question is asked:

### Step 1: Document Processing (ETL)
- **Extraction**: We use `@langchain/community/document_loaders/fs/pdf` to extract raw text from uploaded PDF files.
- **Chunking**: Large documents are split using `RecursiveCharacterTextSplitter`. 
  - **Chunk Size**: `1000 characters`
  - **Overlap**: `200 characters` (to ensure context isn't lost at boundaries).
- **Embedding**: Each chunk is passed to OpenAI's `text-embedding-3-small` model, which converts human text into a high-dimensional vector.

### Step 2: Vector Search & Retrieval
- **Vector Store**: Currently, we use `MemoryVectorStore` for rapid development. This stores the embeddings in memory, indexed for semantic search.
- **Similarity Search**: When a user asks a question, the question itself is embedded. The system finds the top chunks from the vector store that are mathematically "nearest" in meaning (cosine similarity).

### Step 3: Prompt Engineering & Response
- **Retrieval Chain**: We use LangChain's `createRetrievalChain`.
- **Context Injection**: The system doesn't just ask the LLM "What's the answer?". It sends a prompt like:
  > *"You are a helpful AI customer support agent. Use ONLY the following context to answer: [RETRIEVED CONTEXT]. Question: [USER QUESTION]"*
- **Final Output**: The LLM (GPT-4o) generates a grounded, accurate answer based strictly on the provided company facts.

---

## 🛠 Design Decisions

- **Vite (Frontend)**: Chosen for its blazing-fast HMR (Hot Module Replacement) and modern tooling.
- **Tailwind CSS 4**: Used for professional styling without writing thousands of lines of custom CSS. 
- **Concurrently**: Added to the root directory to allow developers to start the entire system with one simple `npm run dev` command.
- **Error Handling**: Implemented custom loading states and error messages in `Admin.jsx` and `Chat.jsx` to ensure a smooth user experience even when things go wrong.

---

## 📈 Future Scalability

- **Pinecone Integration**: For production workloads, the `MemoryVectorStore` can be swapped for a distributed vector database like Pinecone or ChromaDB.
- **Multi-tenant Documentation**: Currently, one user's uploads populate one store. This can be expanded to separate knowledge bases for different departments.
- **Streaming Responses**: GPT-4o supports streaming, which would allow the UI to show answers typing out in real-time.

---
**Created by Sagar Sangle**  
*Full-Stack Developer | AI Enthusiast | Cloud Architect*  
[LinkedIn](https://www.linkedin.com/in/sagar-sangale-15031994/) | [GitHub](https://github.com/Sagarsangale01) | [Portfolio](http://sagarsangale.in/)  
*March 2026*
