import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera } from '@react-three/drei';
import { ProjectShowcase3D } from '../3d/ProjectShowcase3D';
import { EnhancedParticleField } from '../3d/EnhancedParticleField';
import { Suspense } from 'react';
import { ExternalLink, Github, X, ChevronRight } from 'lucide-react';

export interface ProjectData {
  title: string;
  shortName: string;
  description: string;
  bullets: string[];
  tech: string[];
  color: string;
  github: string;
  live: string;
  date: string;
}

export const projects: ProjectData[] = [
  {
    title: "Reliable Webhook Delivery Service",
    shortName: "Webhook Delivery Service",
    description: "Built a multi-tenant webhook delivery service (10 REST endpoints), designed as a leased job queue sending HMAC-SHA256 signed callbacks with guaranteed at-least-once delivery.",
    bullets: [
      "Saved events and deliveries in one @Transactional with idempotent ingestion; claimed jobs using FOR UPDATE SKIP LOCKED and a 30s crash-recovery lease (zero double-claims, 5 workers, 100 deliveries).",
      "Implemented decorrelated-jitter retries (8 attempts, dead-letter and redrive), a per-endpoint circuit breaker, SSRF-safe URL validation and tenant isolation via TenantFilter.",
      "Used Flyway migrations, JUnit and Testcontainers tests, Docker Compose and Actuator health checks.",
    ],
    tech: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway", "Docker", "Testcontainers", "JUnit"],
    color: "#38bdf8",
    github: "https://github.com/Vaibhav-0111",
    live: "",
    date: "Aug 2026"
  },
  {
    title: "NimbusCart — User Service (Microservice)",
    shortName: "NimbusCart Microservice",
    description: "High-performance user microservice with Spring Boot, Spring Data JPA, and PostgreSQL utilizing clean layered architecture, DTOs, and Bean Validation.",
    bullets: [
      "Built a user microservice with Spring Boot, Spring Data JPA and PostgreSQL using layered architecture (controller, service, repository), DTOs and Bean Validation.",
      "Secured REST APIs with Spring Security: JWT login, custom auth filter, BCrypt password hashing and role-based access (@PreAuthorize, ADMIN-only delete).",
      "Centralized @RestControllerAdvice error handling, robust audit logging, and automated Flyway schema migrations.",
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA/Hibernate", "PostgreSQL", "Flyway", "Maven"],
    color: "#34d399",
    github: "https://github.com/Vaibhav-0111",
    live: "",
    date: "Jul 2026 – Aug 2026"
  },
  {
    title: "Autonomous Enterprise Intelligence System",
    shortName: "Enterprise Agentic RAG",
    description: "Designed a 7-agent LangGraph system (Planner, Retriever, SQL, Analytics, Visualization, Explanation, Critic) that autonomously answers complex business questions from enterprise documents and databases.",
    bullets: [
      "Designed a 7-agent LangGraph pipeline to autonomously answer complex business questions via document retrieval, database querying, and insight generation.",
      "Implemented RAG over 24,000+ chunks in Qdrant, a GPT-4o NL-to-SQL agent with live PostgreSQL execution, and automated Plotly chart generation.",
      "Deployed via Docker Compose, FastAPI, and Streamlit; integrated LangSmith tracing and a Critic agent for hallucination detection (94% avg. confidence).",
    ],
    tech: ["Python", "LangGraph", "LangChain", "GPT-4o", "Qdrant", "PostgreSQL", "FastAPI", "Streamlit", "Docker"],
    color: "#a855f7",
    github: "https://github.com/Vaibhav-0111/enterprise-agentic-rag",
    live: "",
    date: "Mar 2025"
  },
  {
    title: "Agro – AI Crop Health Predictor",
    shortName: "Agro – AI",
    description: "End-to-end crop disease and stress prediction system using deep learning CNN + LSTM architectures on agricultural sensor streams and satellite imagery.",
    bullets: [
      "Built a crop disease and stress prediction system using CNN + LSTM on PlantVillage (~54K images) and sensor time-series data, reaching 96.3% accuracy.",
      "Optimized ML pipeline with ONNX Runtime for low-latency real-time inference, anomaly detection, and automated crop advisories.",
      "Integrated Gemini API for conversational agricultural diagnosis and field management recommendations.",
    ],
    tech: ["Python", "CNN", "LSTM", "ONNX Runtime", "Gemini API", "PyTorch"],
    color: "#64ffda",
    github: "https://green-eye-tlbw.vercel.app/",
    live: "https://green-eye-tlbw.vercel.app/",
    date: "Oct 2025"
  },
  {
    title: "COVID-19 Variants Detection Analyzer",
    shortName: "COVID-19 Analyzer",
    description: "Data-driven analytics platform with interactive dashboards for SARS-CoV-2 variant evolution, transmission trends, and lineage prediction.",
    bullets: [
      "Built a Streamlit analytics platform with interactive dashboards for SARS-CoV-2 variant evolution, lineage distribution, and geographical spread.",
      "Trained Random Forest, Logistic Regression, and SVM models for lineage prediction; Random Forest reached 95.1% accuracy, 94.6% F1, and 0.97 ROC-AUC.",
      "Preprocessed genomic datasets using Pandas and NumPy; dynamic Plotly, Matplotlib, and Seaborn visual analytics.",
    ],
    tech: ["Python", "Pandas", "NumPy", "Plotly", "Matplotlib", "Seaborn", "Scikit-learn", "Streamlit"],
    color: "#ff6b9d",
    github: "https://github.com/Vaibhav-0111/COVID-19-Detection-Analyzer",
    live: "",
    date: "Jun 2025"
  }
];

export const Projects3DSection = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const selectedProject = selected !== null ? projects[selected] : null;

  return (
    <section id="projects" className="relative min-h-screen overflow-hidden py-20 flex flex-col justify-between">
      {/* Full-screen 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 11]} fov={75} />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={selected === null}
            autoRotate={false}
          />
          <ambientLight intensity={0.25} />
          <pointLight position={[10, 10, 10]} intensity={1.2} color="#38bdf8" />
          <pointLight position={[-10, -10, -10]} intensity={0.9} color="#64ffda" />
          <pointLight position={[0, 10, -10]} intensity={0.6} color="#a855f7" />
          <Stars radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={0.8} />
          <Suspense fallback={null}>
            <ProjectShowcase3D projects={projects} onSelect={setSelected} selected={selected} />
            <EnhancedParticleField count={1500} interactive={true} color="#38bdf8" speed={0.012} />
          </Suspense>
        </Canvas>
      </div>

      {/* Top Header - Spacious & Prominent */}
      <div className="relative z-10 text-center px-4 pt-4 pointer-events-none">
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2"
          initial={{ opacity: 0, y: -25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>
        <motion.p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        >
          Click any 3D cube to inspect architecture and key engineering highlights
        </motion.p>
      </div>

      {/* Interactive Project Switcher (Clean bottom-docked pill menu) */}
      <div className="relative z-20 px-4 pb-6 mt-auto">
        <div className="flex flex-col items-center gap-3 max-w-5xl mx-auto">
          {/* Project Switcher Bar */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-2 md:gap-3 glass p-2 md:p-3 rounded-2xl backdrop-blur-xl border border-white/15 shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {projects.map((proj, idx) => {
              const isSelected = selected === idx;
              return (
                <button
                  key={proj.title}
                  onClick={() => setSelected(isSelected ? null : idx)}
                  className={`flex items-center gap-2 px-3.5 md:px-4 py-2 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-200 ${
                    isSelected 
                      ? 'shadow-lg scale-105' 
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                  style={{
                    background: isSelected ? `${proj.color}35` : 'transparent',
                    border: `1.5px solid ${isSelected ? proj.color : 'rgba(255,255,255,0.12)'}`,
                    color: isSelected ? proj.color : undefined
                  }}
                >
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: proj.color }}></span>
                  <span>{proj.shortName}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a href="https://github.com/Vaibhav-0111?tab=repositories" target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl text-xs md:text-sm font-semibold glass border border-sky-400/40 text-sky-400 hover:bg-sky-400/15 transition-all flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>All Repositories</span>
            </a>
            <a href="/resume"
              className="px-4 py-2 rounded-xl text-xs md:text-sm font-semibold glass border border-purple-400/40 text-purple-400 hover:bg-purple-400/15 transition-all flex items-center gap-1.5"
            >
              <span>View Resume</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Detail Drawer (Large Typography, Generous Line Spacing) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-y-0 left-0 z-50 flex items-center p-3 md:p-8"
            initial={{ opacity: 0, x: -400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -400 }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          >
            <div
              className="relative p-6 md:p-8 rounded-3xl max-w-lg w-[92vw] sm:w-[460px] md:w-[500px] max-h-[90vh] overflow-y-auto"
              style={{
                background: 'rgba(6, 6, 16, 0.94)',
                border: `1.5px solid ${selectedProject.color}`,
                backdropFilter: 'blur(24px)',
                boxShadow: `0 0 60px ${selectedProject.color}40`,
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/15 transition-colors text-white/70 hover:text-white"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Date */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs md:text-sm font-mono font-semibold px-3 py-1 rounded-lg" style={{ background: `${selectedProject.color}25`, color: selectedProject.color }}>
                  {selectedProject.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-extrabold mb-4 leading-snug" style={{ color: selectedProject.color }}>
                {selectedProject.title}
              </h3>

              {/* Description */}
              <p className="text-white/90 text-sm md:text-base leading-relaxed mb-6 font-normal">
                {selectedProject.description}
              </p>

              {/* Architecture & Highlights */}
              <div className="mb-6 space-y-3">
                <p className="text-xs md:text-sm font-bold uppercase tracking-wider" style={{ color: selectedProject.color }}>
                  Key Highlights & Architecture:
                </p>
                <ul className="space-y-3">
                  {selectedProject.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-white/80 leading-relaxed">
                      <span style={{ color: selectedProject.color }} className="mt-1 shrink-0 font-bold text-sm">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mb-7">
                <p className="text-xs md:text-sm font-bold mb-2.5 uppercase tracking-wider" style={{ color: selectedProject.color }}>
                  Tech Stack:
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span key={t} className="text-xs md:text-sm px-3 py-1 rounded-lg font-medium"
                      style={{ background: `${selectedProject.color}18`, border: `1px solid ${selectedProject.color}50`, color: '#ffffff' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-3 border-t border-white/10">
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs md:text-sm px-4 py-2.5 rounded-xl font-bold transition-all hover:scale-105 shadow-md"
                  style={{ background: `${selectedProject.color}25`, border: `1.5px solid ${selectedProject.color}`, color: selectedProject.color }}>
                  <Github className="w-4 h-4" /> View on GitHub
                </a>
                {selectedProject.live && (
                  <a href={selectedProject.live} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs md:text-sm px-4 py-2.5 rounded-xl font-bold transition-all hover:scale-105 shadow-md"
                    style={{ background: `${selectedProject.color}25`, border: `1.5px solid ${selectedProject.color}`, color: selectedProject.color }}>
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
