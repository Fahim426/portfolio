/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SkillGroup, WorkExperience, Education, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Y S ABDUL FAHIME",
  firstName: "ABDUL",
  lastName: "FAHIME",
  title: "AI & Data Science Engineer",
  subTitle: "Full-Stack & Generative AI Developer",
  email: "fahimabdul426@gmail.com",
  phone: "+91 94002 36315",
  github: "https://github.com/Fahim426",
  linkedin: "https://linkedin.com/in/abdulfahime",
  summary: "Artificial Intelligence and Data Science undergraduate with hands-on experience designing AI-powered full-stack applications, conversational voice assistants, and multi-modal intelligent platforms. Proficient in Python, FastAPI, React.js, PyTorch, and Generative AI, with a focus on building scalable, production-ready solutions across automation and educational technology.",
};

export const SERVICES = [
  {
    id: "01",
    title: "AI & Generative AI",
    description: "Engineering conversational voice assistants, multi-modal intelligent agents, and fine-tuning model workflows. Proficient with OpenAI, Gemini API, LLM orchestration, and Whisper AI for speech recognition.",
  },
  {
    id: "02",
    title: "Full-Stack Web Dev",
    description: "Developing robust frontends with React.js & Tailwind CSS paired with high-performance python API layers like FastAPI or Flask, completed with SQLite/SQL persistent storage and real-time WebSockets.",
  },
  {
    id: "03",
    title: "Model & Workflow Optimization",
    description: "Designing end-to-end medical image enhancements, computer vision solutions with OpenCV, Super-Resolution (Real-ESRGAN), and optimizing general workflow GPU acceleration.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "CartTalk: Smart Grocery Voice Assistant",
    subtext: "Voice-Assistant",
    category: "Full-Stack & AI",
    year: "2025",
    technologies: ["Python", "FastAPI", "React.js", "Gemini API", "SQLite", "Edge-TTS"],
    description: [
      "Engineered an AI-powered, voice-based grocery ordering system with real-time speech interaction and conversational AI support.",
      "Integrated the Google Gemini API for speech-to-text, intent recognition, bilingual interaction, and intelligent response generation.",
      "Built a React.js frontend and FastAPI backend with WebSocket-based real-time communication for a seamless user experience.",
      "Implemented product retrieval, inventory management, cart processing, and order handling backed by a SQLite database.",
      "Added AI-driven recipe assistance, Edge-TTS voice responses, and an admin dashboard for product and order management."
    ],
    githubUrl: "https://github.com/Fahim426"
  },
  {
    id: "02",
    title: "Smart LMS Assistant: Transforming Learning with AI",
    subtext: "LMS Platform Assistant",
    category: "Generative AI",
    year: "2025",
    technologies: ["Python", "Streamlit", "Whisper AI", "OpenCV", "FFmpeg"],
    description: [
      "Designed a multi-modal AI assistant capable of processing text, image, audio, and video educational content.",
      "Integrated Whisper AI and FFmpeg for audio/video transcription and intelligent content extraction.",
      "Implemented OCR, text enhancement, classification, and moderation modules to support learning workflows.",
      "Built a unified Streamlit platform enabling seamless interaction across multiple learning formats."
    ],
    githubUrl: "https://github.com/Fahim426"
  },
  {
    id: "03",
    title: "AI-Based X-Ray Image Enhancement System",
    subtext: "Medical Image CV Core",
    category: "Computer Vision / ML",
    year: "2024",
    technologies: ["Python", "PyTorch", "OpenCV", "Real-ESRGAN"],
    description: [
      "Developed a deep-learning medical image enhancement system to improve low-resolution X-ray images.",
      "Implemented Real-ESRGAN super-resolution techniques to enhance image clarity and diagnostic quality.",
      "Evaluated reconstruction quality using PSNR and SSIM metrics to benchmark enhancement performance.",
      "Optimized image-processing workflows with GPU acceleration for efficient, high-throughput enhancement."
    ],
    githubUrl: "https://github.com/Fahim426"
  }
];

export const EXPERIENCES: WorkExperience[] = [
  {
    role: "AI & Data Science Intern",
    company: "Webcoffee Innovations Private Limited",
    location: "Ernakulam, Kerala",
    period: "May 2025 – Jul 2025",
    highlights: [
      "Developed and tested AI/ML components spanning machine learning workflows, data analysis, and end-to-end AI solution development.",
      "Contributed to multi-modal AI systems for LMS content moderation and enhancement, improving the quality and safety of educational content.",
      "Applied content-processing techniques and model workflows to build intelligent educational systems alongside the engineering team."
    ]
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "MES College of Engineering",
    location: "Kuttippuram, Kerala",
    period: "Oct 2022 – May 2026"
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages & Tools",
    items: ["Python", "SQL", "Git", "Postman", "Docker", "Firebase"]
  },
  {
    category: "Frameworks & Libraries",
    items: ["FastAPI", "Flask", "React.js", "Streamlit", "PyTorch", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "OpenCV"]
  },
  {
    category: "AI / ML Core Tools",
    items: ["Whisper AI", "Gemini API", "Edge-TTS", "FFmpeg", "HuggingFace Transformers", "Google Colab", "Super-Resolution"]
  },
  {
    category: "Databases & Storage",
    items: ["SQLite", "PostgreSQL", "Data pipelines"]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Python for Data Science",
    issuer: "NPTEL, certified by IIT Madras",
    date: "Aug 2024"
  }
];
