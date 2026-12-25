import { Project } from "../../types";

export const projectData: Project[] = [
  {
    id: 1,
    title: "Agentic RAG IT Support Copilot",
    description:
      "Enterprise Agentic RAG system built with LangGraph and FastAPI routing IT queries across a Pinecone knowledge base and Tavily fallback, achieving 97.2% hit rate@4 and cutting unsupported claims to 0.8% via LLM-as-Judge.",
    image: "/agentic-rag-working.jpg",
    tech: ["LangGraph", "FastAPI", "Pinecone", "Next.js", "Python", "Docker", "LangSmith"],
    link: "https://agentic-rag-it-support-sandy.vercel.app/",
    github: "https://github.com/SimranDangol/agentic-rag-it-support",
    category: "Agentic AI",
  },
  {
    id: 2,
    title: "Real-Time Voice Assistant",
    description:
      "Low-latency voice agent combining Deepgram speech-to-text, LLM tool calling, and streaming TTS with sub-877ms audio onset latency, real-time barge-in interruptions via AbortController, and Redis/BullMQ production hardening.",
    image: "/voice-assistant-preview.png",
    tech: ["TypeScript", "Express", "WebSockets", "Deepgram", "Next.js", "Redis", "BullMQ", "PostgreSQL"],
    link: "https://real-time-voice-assistant-acno.vercel.app/",
    github: "https://github.com/SimranDangol/Real-Time-Voice-Assistant",
    category: "Voice AI",
  },
  {
    id: 3,
    title: "SyncSpace",
    description:
      "Collaborative document editor built for resilient real-time work, with offline editing, Yjs/Hocuspocus synchronization, document branching, permissions, comments, and conflict-aware merging.",
    image: "/syncspace-working.png",
    tech: ["Next.js", "TypeScript", "Tiptap", "Yjs", "Hocuspocus", "Express", "PostgreSQL"],
    link: "https://sync-space-sigma-pink.vercel.app/",
    github: "https://github.com/SimranDangol/SyncSpace",
    category: "Collaboration",
  },
  {
    id: 4,
    title: "Campus Knowledge Assistant",
    description:
      "Campus policy assistant that answers questions from university documents with page citations and role-based access control. Built with hybrid PostgreSQL/pgvector retrieval, FastAPI, and Next.js, with an optional LangGraph workflow.",
    image: "/campus-rag-ui-preview.png",
    tech: ["Python", "FastAPI", "Next.js", "PostgreSQL", "pgvector", "LangGraph", "Groq"],
    link: "https://campus-rag-web-lake.vercel.app/",
    github: "https://github.com/SimranDangol/Campus_Knowledge_Assistant_RAG",
    category: "RAG",
  },
];
