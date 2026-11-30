import { Project } from "../../types";

export const projectData: Project[] = [
  {
    id: 1,
    title: "Agentic RAG IT Support Copilot",
    description:
      "Enterprise Agentic RAG system built with LangGraph and FastAPI routing IT queries across a Pinecone knowledge base and Tavily fallback, achieving 97.2% hit rate@4 and cutting unsupported claims to 0.8% via LLM-as-Judge.",
    image: "/agentic-rag.png",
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
    image: "/voice-assistant.png",
    tech: ["TypeScript", "Express", "WebSockets", "Deepgram", "Next.js", "Redis", "BullMQ", "PostgreSQL"],
    link: "https://real-time-voice-assistant-acno.vercel.app/",
    github: "https://github.com/SimranDangol/Real-Time-Voice-Assistant",
    category: "Voice AI",
  },
  {
    id: 3,
    title: "Nepal Road Map Visualization",
    description:
      "Interactive geospatial visualization mapping national highways, feeder roads, and urban road networks across Nepal with dynamic routing and layered vector data.",
    image: "/Project9.png",
    tech: ["React", "Leaflet", "GeoJSON", "Tailwind CSS"],
    link: "https://np-road-map.vercel.app/",
    github: "https://github.com/SimranDangol",
    category: "Frontend",
  },
  {
    id: 4,
    title: "Recruitment & Job Portal",
    description:
      "Full-stack recruitment marketplace connecting applicants and hiring teams with resume parsing, stage pipelines, and role-based applicant tracking.",
    image: "/Project6.png",
    tech: ["React", "Express", "MongoDB", "Node.js", "Tailwind CSS"],
    link: "https://job-portal-7std.onrender.com",
    github: "https://github.com/SimranDangol",
    category: "Full Stack",
  },
];
